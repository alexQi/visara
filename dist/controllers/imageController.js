"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isLocalFilePath = isLocalFilePath;
const qwenVlService_1 = __importDefault(require("../services/qwenVlService"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
function isLocalFilePath(filePath) {
    if (filePath.startsWith('/') || (process.platform === 'win32' && /^[A-Z]:\\/.test(filePath))) {
        return true;
    }
    try {
        const resolvedPath = path_1.default.resolve(filePath);
        return fs_1.default.existsSync(resolvedPath) && fs_1.default.statSync(resolvedPath).isFile();
    }
    catch {
        return false;
    }
}
async function readFileAsBase64(filePath) {
    try {
        const resolvedPath = path_1.default.resolve(filePath);
        const buffer = await fs_1.default.promises.readFile(resolvedPath);
        const base64String = buffer.toString('base64');
        return base64String.replace(/\s/g, '');
    }
    catch (error) {
        throw new Error(`Failed to read file ${filePath}: ${error.message}`);
    }
}
function getMimeTypeFromFilePath(filePath) {
    const ext = path_1.default.extname(filePath).toLowerCase();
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
    constructor() {
        this.qwenVlService = new qwenVlService_1.default();
    }
    async processImage(req, res) {
        try {
            const request = {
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
            const result = await this.processImageRequest(request);
            res.json(result);
        }
        catch (error) {
            console.error('Error processing image:', error);
            res.status(500).json({
                error: 'Failed to process image',
                details: error.message
            });
        }
    }
    async processImageRequest(request) {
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
    async processUploadedFile(req, res) {
        try {
            if (!req.file) {
                res.status(400).json({ error: 'No file uploaded' });
                return;
            }
            const base64Image = req.file.buffer.toString('base64');
            const request = {
                imageBase64: base64Image,
                prompt: req.body.prompt,
                model: req.body.model,
                temperature: req.body.temperature,
                maxTokens: req.body.maxTokens
            };
            const result = await this.qwenVlService.analyzeImage(request);
            res.json(result);
        }
        catch (error) {
            console.error('Error processing uploaded file:', error);
            res.status(500).json({
                error: 'Failed to process uploaded file',
                details: error.message
            });
        }
    }
}
exports.default = ImageController;
//# sourceMappingURL=imageController.js.map