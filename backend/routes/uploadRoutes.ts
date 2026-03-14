import { Router } from 'express';
import { handleUpload } from '../controllers/uploadController';
import { upload } from '../middleware/upload';

const router = Router();

router.post('/upload', upload.single('file'), handleUpload);

export default router;
