import dotenv from 'dotenv';
import path from 'path';

const envPath = path.resolve(process.cwd(), '.env');
if (require('fs').existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

interface AppConfig {
  qwenVlApiKey: string;
  qwenVlApiBaseUrl: string;
  
  port: number;
  host: string;
  
  cacheTtl: number;
  cacheCheckPeriod: number;
  
  maxFileSize: number;
  allowedMimeTypes: string[];
}

class ConfigManager {
  private static instance: ConfigManager;
  public readonly config: AppConfig;

  private constructor() {
    this.config = this.loadConfig();
  }

  private loadConfig(): AppConfig {
    const config: AppConfig = {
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

  private getEnv(key: string, defaultValue: string): string {
    return process.env[key] || defaultValue;
  }

  public static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  public getConfig(): AppConfig {
    return this.config;
  }
}

export default ConfigManager;
export type { AppConfig };