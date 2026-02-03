import multer from 'multer';
import ConfigManager from '../utils/config';

const config = ConfigManager.getInstance().getConfig();

const fileFilter = (req: any, file: any, cb: any) => {
  if (config.allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`File type ${file.mimetype} not allowed. Allowed types: ${config.allowedMimeTypes.join(', ')}`), false);
  }
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: config.maxFileSize
  },
  fileFilter
});

export const createFileValidationMiddleware = () => upload.single('image');

export const handleFileUploadError = (error: any, req: any, res: any, next: any) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: `File size exceeds maximum allowed size of ${config.maxFileSize} bytes` });
    }
    return res.status(400).json({ error: error.message });
  } else if (error) {
    return res.status(400).json({ error: error.message });
  }
  next();
};