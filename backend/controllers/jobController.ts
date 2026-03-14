import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { JobStatusResponse, JobResultResponse, InterestRequest } from '../types';

export const getJobStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const jobId = parseInt(req.params.jobId);

    if (isNaN(jobId)) {
      res.status(400).json({ error: 'Invalid job ID' });
      return;
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      res.status(404).json({ error: 'Job not found' });
      return;
    }

    const response: JobStatusResponse = {
      jobId: job.id.toString(),
      status: job.status as any,
      progress: job.progress,
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

export const getJobResult = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const jobId = parseInt(req.params.jobId);

    if (isNaN(jobId)) {
      res.status(400).json({ error: 'Invalid job ID' });
      return;
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId },
      include: { result: true },
    });

    if (!job) {
      res.status(404).json({ error: 'Job not found' });
      return;
    }

    if (job.status !== 'COMPLETED') {
      res.status(200).json({ message: 'Job not yet completed', status: job.status });
      return;
    }

    if (!job.result) {
      res.status(404).json({ error: 'Result not found' });
      return;
    }

    const response: JobResultResponse = {
      jobId: job.id.toString(),
      wordCount: job.result.wordCount,
      paragraphCount: job.result.paragraphCount,
      topKeywords: job.result.keywords,
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

export const registerInterest = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, email, selectedStep }: InterestRequest = req.body;

    if (!name || !email || !selectedStep) {
      res.status(400).json({ error: 'Name, email, and selectedStep are required' });
      return;
    }

    console.log(`[Interest] Name: ${name}, Email: ${email}, Step: ${selectedStep}`);

    res.status(200).json({ message: 'Interest registered successfully' });
  } catch (error) {
    next(error);
  }
};
