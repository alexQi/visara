import { Request, Response } from 'express';
import QwenVlService from '../services/qwenVlService';
import { ImageProcessingRequest, ImageAnalysisResult } from '../models';
import fs from 'fs';
import path from 'path';

export function isLocalFilePath(filePath: string): boolean {
  if (filePath.startsWith('/') || (process.platform === 'win32' && /^[A-Z]:\\/.test(filePath))) {
    return true;
  }
  
  try {
    const resolvedPath = path.resolve(filePath);
    return fs.existsSync(resolvedPath) && fs.statSync(resolvedPath).isFile();
  } catch {
    return false;
  }
}

async function readFileAsBase64(filePath: string): Promise<string> {
  try {
    const resolvedPath = path.resolve(filePath);
    const buffer = await fs.promises.readFile(resolvedPath);
    const base64String = buffer.toString('base64');
    return base64String.replace(/\s/g, '');
  } catch (error) {
    throw new Error(`Failed to read file ${filePath}: ${(error as Error).message}`);
  }
}

function getMimeTypeFromFilePath(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.png':
      return 'image/png';
    case '.webp':
      return 'image/webp';
    case '.gif':
      return 'image/gif';
    case '.bmp':
      return 'image/bmp';
    default:
      return 'image/jpeg';
  }
}

class ImageController {
  private qwenVlService: QwenVlService;

  constructor() {
    this.qwenVlService = new QwenVlService();
  }

  async processImage(req: Request, res: Response): Promise<void> {
    try {
      const request: ImageProcessingRequest = {
        imageUrl: req.body.imageUrl,
        imageBase64: req.body.imageBase64,
        prompt: req.body.prompt,
        model: req.body.model,
        temperature: req.body.temperature,
        maxTokens: req.body.maxTokens
      };

      if (!request.imageUrl && !request.imageBase64) {
        res.status(400).json({ error: 'Either imageUrl or imageBase64 must be provided' });
        return;
      }

      const result: ImageAnalysisResult = await this.processImageRequest(request);
      
      res.json(result);
    } catch (error) {
      console.error('Error processing image:', error);
      res.status(500).json({ 
        error: 'Failed to process image',
        details: (error as Error).message 
      });
    }
  }

  async processImageRequest(request: ImageProcessingRequest): Promise<ImageAnalysisResult> {
    if (!request.imageUrl && !request.imageBase64) {
      throw new Error('Either imageUrl or imageBase64 must be provided');
    }

    let processedRequest = { ...request };
    
    if (request.imageUrl && isLocalFilePath(request.imageUrl)) {
      const base64Data = await readFileAsBase64(request.imageUrl);
      processedRequest = {
        imageBase64: base64Data,
        mimeType: getMimeTypeFromFilePath(request.imageUrl),
        prompt: request.prompt,
        model: request.model,
        temperature: request.temperature,
        maxTokens: request.maxTokens
      };
    }
    
    return await this.qwenVlService.analyzeImage(processedRequest);
  }

  async processUploadedFile(req: Request, res: Response): Promise<void> {
    try {
      if (!req.file) {
        res.status(400).json({ error: 'No file uploaded' });
        return;
      }

      const base64Image = req.file.buffer.toString('base64');
      
      const request: ImageProcessingRequest = {
        imageBase64: base64Image,
        prompt: req.body.prompt,
        model: req.body.model,
        temperature: req.body.temperature,
        maxTokens: req.body.maxTokens
      };

      const result: ImageAnalysisResult = await this.qwenVlService.analyzeImage(request);
      
      res.json(result);
    } catch (error) {
      console.error('Error processing uploaded file:', error);
      res.status(500).json({ 
        error: 'Failed to process uploaded file',
        details: (error as Error).message 
      });
    }
  }
}

export default ImageController;