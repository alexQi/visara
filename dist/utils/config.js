"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const envPath = path_1.default.resolve(process.cwd(), '.env');
if (require('fs').existsSync(envPath)) {
    dotenv_1.default.config({ path: envPath });
}
class ConfigManager {
    constructor() {
        this.config = this.loadConfig();
    }
    loadConfig() {
        const config = {
            qwenVlApiKey: this.getEnv('QWEN_VL_API_KEY', ''),
            qwenVlApiBaseUrl: this.getEnv('QWEN_VL_API_BASE_URL', 'https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation'),
            port: parseInt(this.getEnv('PORT', '9451'), 10),
            host: this.getEnv('HOST', '0.0.0.0'),
            cacheTtl: parseInt(this.getEnv('CACHE_TTL', '3600'), 10),
            cacheCheckPeriod: parseInt(this.getEnv('CACHE_CHECK_PERIOD', '600'), 10),
            maxFileSize: parseInt(this.getEnv('MAX_FILE_SIZE', '10485760'), 10),
            allowedMimeTypes: this.getEnv('ALLOWED_MIME_TYPES', 'image/jpeg,image/png,image/webp').split(',')
        };
        if (!config.qwenVlApiKey) {
            throw new Error('QWEN_VL_API_KEY is required in environment variables');
        }
        return config;
    }
    getEnv(key, defaultValue) {
        return process.env[key] || defaultValue;
    }
    static getInstance() {
        if (!ConfigManager.instance) {
            ConfigManager.instance = new ConfigManager();
        }
        return ConfigManager.instance;
    }
    getConfig() {
        return this.config;
    }
}
exports.default = ConfigManager;
//# sourceMappingURL=config.js.map