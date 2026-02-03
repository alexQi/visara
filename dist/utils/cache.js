"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_cache_1 = __importDefault(require("node-cache"));
const config_1 = __importDefault(require("./config"));
class CacheManager {
    constructor() {
        const config = config_1.default.getInstance().getConfig();
        this.cache = new node_cache_1.default({
            stdTTL: config.cacheTtl,
            checkperiod: config.cacheCheckPeriod,
            useClones: false
        });
    }
    static getInstance() {
        if (!CacheManager.instance) {
            CacheManager.instance = new CacheManager();
        }
        return CacheManager.instance;
    }
    get(key) {
        const entry = this.cache.get(key);
        if (entry) {
            return entry.data;
        }
        return undefined;
    }
    set(key, data, ttl) {
        const entry = {
            data,
            timestamp: Date.now()
        };
        if (ttl !== undefined) {
            this.cache.set(key, entry, ttl);
        }
        else {
            this.cache.set(key, entry);
        }
    }
    has(key) {
        return this.cache.has(key);
    }
    del(key) {
        this.cache.del(key);
    }
    flushAll() {
        this.cache.flushAll();
    }
    getStats() {
        return this.cache.getStats();
    }
    generateImageCacheKey(request) {
        const hashableRequest = {
            imageUrl: request.imageUrl,
            imageBase64: request.imageBase64 ? request.imageBase64.substring(0, 100) : null,
            prompt: request.prompt,
            model: request.model,
            temperature: request.temperature,
            maxTokens: request.maxTokens
        };
        return `image:${JSON.stringify(hashableRequest)}`;
    }
}
exports.default = CacheManager;
//# sourceMappingURL=cache.js.map