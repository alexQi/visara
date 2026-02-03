import express from 'express';
import cors from 'cors';
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import ConfigManager from './utils/config';
import ImageController from './controllers/imageController';
import { isLocalFilePath } from './controllers/imageController';
import { z } from "zod";

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const server = new McpServer({
  name: 'visara',
  version: '1.0.0',
});

const config = ConfigManager.getInstance().getConfig();
const imageController = new ImageController();

server.registerTool(
  "analyze_image",
  {
    description: "Analyze an image and extract detailed information including objects, text content, and scene understanding",
    inputSchema: {
      image: z.string().describe("Image URL or base64 encoded image data"),
      prompt: z.string().optional().describe("Custom prompt for image analysis"),
      model: z.string().optional().describe("Model to use (default: qwen-vl-plus)"),
      temperature: z.number().optional().describe("Temperature for generation (0.0-1.0)"),
      maxTokens: z.number().optional().describe("Maximum tokens for response")
    },
  },
    async (args) => {
      try {
        if (!args.image) {
          throw new Error('Image parameter must be provided');
        }
        
        let request;
        if (args.image.startsWith('data:') || args.image.startsWith('http') || args.image.startsWith('https') || isLocalFilePath(args.image)) {
          request = {
            imageUrl: args.image,
            prompt: args.prompt,
            model: args.model,
            temperature: args.temperature,
            maxTokens: args.maxTokens
          };
        } else {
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
      } catch (error) {
        console.error('Error executing analyze_image tool:', error);
        return {
          content: [{
            type: 'text',
            text: `Failed to analyze image: ${(error as Error).message}`
          }],
        };
      }
    }
);

server.registerTool(
  "ping",
  {
    description: "测试 MCP 是否正常",
    inputSchema: {}
  },
  async () => {
    return {
      content: [{ type: "text", text: "pong ✅" }],
    };
  }
);

app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'visara',
    timestamp: new Date().toISOString()
  });
});

const transport = new StreamableHTTPServerTransport({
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

export default server;