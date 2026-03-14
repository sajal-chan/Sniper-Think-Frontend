import { Queue } from 'bullmq';
import redis from '../config/redis';
import { JobPayload } from '../types';

export const fileQueue = new Queue<JobPayload>('file-processing', {
  connection: redis,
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
