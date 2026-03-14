import { Worker, Job as BullJob } from 'bullmq';
import * as fs from 'fs/promises';
import * as path from 'path';
import pdfParse from 'pdf-parse';
import redis from '../config/redis';
import prisma from '../config/db';
import { JobPayload, ProcessingResult } from '../types';

const STOPWORDS = new Set([
  'a', 'the', 'is', 'in', 'of', 'to', 'and', 'for', 'it', 'that', 'with', 'this', 'on', 'at', 'be', 'as', 'by', 'are', 'was', 'were', 'has', 'have', 'had', 'but', 'or', 'an'
]);

const processFile = async (text: string): Promise<ProcessingResult> => {
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const paragraphCount = text.split(/\n\n+/).filter(s => s.trim().length > 0).length;

  const tokens = text.toLowerCase().match(/\b[a-z]{3,}\b/g) ?? [];
  const filteredTokens = tokens.filter(token => !STOPWORDS.has(token));

  const frequencyMap = new Map<string, number>();
  for (const token of filteredTokens) {
    frequencyMap.set(token, (frequencyMap.get(token) ?? 0) + 1);
  }

  const keywords = Array.from(frequencyMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([keyword]) => keyword);

  return {
    wordCount,
    paragraphCount,
    keywords,
  };
};

const worker = new Worker<JobPayload>('file-processing', async (job: BullJob<JobPayload>) => {
  const { jobId, filePath } = job.data;

  console.log(`[Worker] Starting job ${jobId} for file: ${filePath}`);

  try {
    await prisma.job.update({
      where: { id: jobId },
      data: { status: 'PROCESSING', progress: 10 },
    });

    let text: string;
    const ext = path.extname(filePath).toLowerCase();

    if (ext === '.pdf') {
      const pdfBuffer = await fs.readFile(filePath);
      const pdfData = await pdfParse(pdfBuffer);
      text = pdfData.text;

      await prisma.job.update({
        where: { id: jobId },
        data: { progress: 40 },
      });
    } else if (ext === '.txt') {
      text = await fs.readFile(filePath, 'utf-8');

      await prisma.job.update({
        where: { id: jobId },
        data: { progress: 40 },
      });
    } else {
      throw new Error('Unsupported file format');
    }

    await prisma.job.update({
      where: { id: jobId },
      data: { progress: 70 },
    });

    const result = await processFile(text);

    await prisma.job.update({
      where: { id: jobId },
      data: { progress: 90 },
    });

    await prisma.result.create({
      data: {
        jobId,
        wordCount: result.wordCount,
        paragraphCount: result.paragraphCount,
        keywords: result.keywords,
      },
    });

    await prisma.job.update({
      where: { id: jobId },
      data: { status: 'COMPLETED', progress: 100 },
    });

    console.log(`[Worker] Job ${jobId} completed successfully`);
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error(`[Worker] Job ${jobId} failed:`, err.message);

    await prisma.job.update({
      where: { id: jobId },
      data: { status: 'FAILED' },
    });

    throw err;
  }
}, {
  connection: redis,
  concurrency: 3,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 2000 },
  },
});

worker.on('completed', (job: BullJob<JobPayload>) => {
  console.log(`[Worker] Job ${job.data.jobId} completed`);
});

worker.on('failed', (job: BullJob<JobPayload> | undefined, err: Error) => {
  console.log(`[Worker] Job failed:`, err.message);
});

console.log('[Worker] File processing worker started');
