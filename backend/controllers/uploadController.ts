import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { upload } from '../middleware/upload';
import { addFileJob } from '../services/queueService';
import { UploadResponse } from '../types';

export const handleUpload = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, email } = req.body;
    const file = req.file as Express.Multer.File;

    if (!file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    if (!name || !email) {
      res.status(400).json({ error: 'Name and email are required' });
      return;
    }

    const user = await prisma.user.upsert({
      where: { email },
      update: { name },
      create: { name, email },
    });

    const fileRecord = await prisma.file.create({
      data: {
        userId: user.id,
        filePath: file.path,
        fileName: file.originalname,
      },
    });

    const job = await prisma.job.create({
      data: {
        fileId: fileRecord.id,
      },
    });

    await addFileJob(job.id, file.path);

    const response: UploadResponse = {
      message: 'File uploaded successfully',
      jobId: job.id,
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};
