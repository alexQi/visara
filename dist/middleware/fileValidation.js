"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleFileUploadError = exports.createFileValidationMiddleware = void 0;
const multer_1 = __importDefault(require("multer"));
const config_1 = __importDefault(require("../utils/config"));
const config = config_1.default.getInstance().getConfig();
const fileFilter = (req, file, cb) => {
    if (config.allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    }
    else {
        cb(new Error(`File type ${file.mimetype} not allowed. Allowed types: ${config.allowedMimeTypes.join(', ')}`), false);
    }
};
const upload = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
    limits: {
        fileSize: config.maxFileSize
    },
    fileFilter
});
const createFileValidationMiddleware = () => upload.single('image');
exports.createFileValidationMiddleware = createFileValidationMiddleware;
const handleFileUploadError = (error, req, res, next) => {
    if (error instanceof multer_1.default.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: `File size exceeds maximum allowed size of ${config.maxFileSize} bytes` });
        }
        return res.status(400).json({ error: error.message });
    }
    else if (error) {
        return res.status(400).json({ error: error.message });
    }
    next();
};
exports.handleFileUploadError = handleFileUploadError;
//# sourceMappingURL=fileValidation.js.map