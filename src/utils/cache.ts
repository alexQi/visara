import NodeCache from 'node-cache';
import ConfigManager from './config';

interface CacheEntry {
  data: any;
  timestamp: number;
}

class CacheManager {
  private static instance: CacheManager;
  private cache: NodeCache;

  private constructor() {
    const config = ConfigManager.getInstance().getConfig();
    this.cache = new NodeCache({
      stdTTL: config.cacheTtl,
      checkperiod: config.cacheCheckPeriod,
      useClones: false
    });
  }

  public static getInstance(): CacheManager {
    if (!CacheManager.instance) {
      CacheManager.instance = new CacheManager();
    }
    return CacheManager.instance;
  }

  public get<T>(key: string): T | undefined {
    const entry = this.cache.get<CacheEntry>(key);
    if (entry) {
      return entry.data as T;
    }
    return undefined;
  }

  public set<T>(key: string, data: T, ttl?: number): void {
    const entry: CacheEntry = {
      data,
      timestamp: Date.now()
    };
    if (ttl !== undefined) {
      this.cache.set(key, entry, ttl);
    } else {
      this.cache.set(key, entry);
    }
  }

  public has(key: string): boolean {
    return this.cache.has(key);
  }

  public del(key: string): void {
    this.cache.del(key);
  }

  public flushAll(): void {
    this.cache.flushAll();
  }

  public getStats(): NodeCache['stats'] {
    return this.cache.getStats();
  }

  public generateImageCacheKey(request: any): string {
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

export default CacheManager;