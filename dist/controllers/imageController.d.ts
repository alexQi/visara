import { Request, Response } from 'express';
import { ImageProcessingRequest, ImageAnalysisResult } from '../models';
export declare function isLocalFilePath(filePath: string): boolean;
declare class ImageController {
    private qwenVlService;
    constructor();
    processImage(req: Request, res: Response): Promise<void>;
    processImageRequest(request: ImageProcessingRequest): Promise<ImageAnalysisResult>;
    processUploadedFile(req: Request, res: Response): Promise<void>;
}
export default ImageController;
//# sourceMappingURL=imageController.d.ts.map