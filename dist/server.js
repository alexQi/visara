"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const streamableHttp_js_1 = require("@modelcontextprotocol/sdk/server/streamableHttp.js");
const config_1 = __importDefault(require("./utils/config"));
const imageController_1 = __importDefault(require("./controllers/imageController"));
const imageController_2 = require("./controllers/imageController");
const zod_1 = require("zod");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json({ limit: '10mb' }));
const server = new mcp_js_1.McpServer({
    name: 'visara',
    version: '1.0.0',
});
const config = config_1.default.getInstance().getConfig();
const imageController = new imageController_1.default();
server.registerTool("analyze_image", {
    description: "Analyze an image and extract detailed information including objects, text content, and scene understanding",
    inputSchema: {
        image: zod_1.z.string().describe("Image URL or base64 encoded image data"),
        prompt: zod_1.z.string().optional().describe("Custom prompt for image analysis"),
        model: zod_1.z.string().optional().describe("Model to use (default: qwen-vl-plus)"),
        temperature: zod_1.z.number().optional().describe("Temperature for generation (0.0-1.0)"),
        maxTokens: zod_1.z.number().optional().describe("Maximum tokens for response")
    },
}, async (args) => {
    try {
        if (!args.image) {
            throw new Error('Image parameter must be provided');
        }
        let request;
        if (args.image.startsWith('data:') || args.image.startsWith('http') || args.image.startsWith('https') || (0, imageController_2.isLocalFilePath)(args.image)) {
            request = {
                imageUrl: args.image,
                prompt: args.prompt,
                model: args.model,
                temperature: args.temperature,
                maxTokens: args.maxTokens
            };
        }
        else {
            request = {
                imageBase64: args.image,
                prompt: args.prompt,
                model: args.model,
                temperature: args.temperature,
                maxTokens: args.maxTokens
            };
        }
        const result = await imageController.processImageRequest(request);
        return {
            content: [{
                    type: 'text',
                    text: result.description
                }],
        };
    }
    catch (error) {
        console.error('Error executing analyze_image tool:', error);
        return {
            content: [{
                    type: 'text',
                    text: `Failed to analyze image: ${error.message}`
                }],
        };
    }
});
server.registerTool("ping", {
    description: "测试 MCP 是否正常",
    inputSchema: {}
}, async () => {
    return {
        content: [{ type: "text", text: "pong ✅" }],
    };
});
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'visara',
        timestamp: new Date().toISOString()
    });
});
const transport = new streamableHttp_js_1.StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
});
server.connect(transport);
app.use('/', (req, res, next) => {
    transport.handleRequest(req, res, req.body)
        .catch(next);
});
const PORT = config.port;
const HOST = config.host;
app.listen(PORT, HOST, () => {
    console.log(`Visara MCP server running on http://${HOST}:${PORT}`);
    console.log('MCP Protocol endpoints are handled by the official SDK');
    console.log('Health check endpoint: GET /health');
});
exports.default = server;
//# sourceMappingURL=server.js.map