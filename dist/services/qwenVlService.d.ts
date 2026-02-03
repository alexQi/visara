import { ImageProcessingRequest, ImageAnalysisResult } from '../models';
declare class QwenVlService {
    private client;
    private config;
    private cacheManager;
    constructor();
    analyzeImage(request: ImageProcessingRequest): Promise<ImageAnalysisResult>;
    private preparePayload;
    private parseResponse;
}
export default QwenVlService;
//# sourceMappingURL=qwenVlService.d.ts.map