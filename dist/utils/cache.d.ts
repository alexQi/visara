import NodeCache from 'node-cache';
declare class CacheManager {
    private static instance;
    private cache;
    private constructor();
    static getInstance(): CacheManager;
    get<T>(key: string): T | undefined;
    set<T>(key: string, data: T, ttl?: number): void;
    has(key: string): boolean;
    del(key: string): void;
    flushAll(): void;
    getStats(): NodeCache['stats'];
    generateImageCacheKey(request: any): string;
}
export default CacheManager;
//# sourceMappingURL=cache.d.ts.map