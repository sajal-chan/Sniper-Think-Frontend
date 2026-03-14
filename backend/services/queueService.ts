import { Queue } from 'bullmq';
import redis from '../config/redis';
import { JobPayload } from '../types';

export const fileQueue = new Queue<JobPayload>('file-processing', {
  connection: {
    host: "127.0.0.1",
    port: 6379
  },
});

export const addFileJob = async (jobId: number, filePath: string): Promise<void> => {
  await fileQueue.add(
    'process-file',
    { jobId, filePath },
    {
      attempts: 3,
      backoff: { type: 'exponential', delay: 2000 },
    }
  );
};
