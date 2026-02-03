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
declare class ConfigManager {
    private static instance;
    readonly config: AppConfig;
    private constructor();
    private loadConfig;
    private getEnv;
    static getInstance(): ConfigManager;
    getConfig(): AppConfig;
}
export default ConfigManager;
export type { AppConfig };
//# sourceMappingURL=config.d.ts.map