const { Client } = require('@modelcontextprotocol/sdk/dist/cjs/client');
const { StreamableHttpClientTransport } = require('@modelcontextprotocol/sdk/dist/cjs/client/streamableHttp');

async function testImageAnalysis() {
  try {
    const transport = new StreamableHttpClientTransport({
      baseUrl: 'http://localhost:9451'
    });
    
    const client = new Client({ name: 'test-client', version: '1.0.0' });
    await client.connect(transport);
    
    console.log('Connected to Visara MCP server');
    
    const pingResult = await client.ping();
    console.log('Ping result:', pingResult);
    
    const imagePath = '/Users/alex/node/fly-eye/visara/6d2649b2-7b30-4150-a668-0da27477b021.png';
    console.log('Analyzing image:', imagePath);
    
    const analyzeResult = await client.callTool({
      name: 'analyze_image',
      arguments: {
        imageUrl: imagePath
      }
    });
    
    console.log('Analysis result:', analyzeResult);
    
    await client.disconnect();
  } catch (error) {
    console.error('Error testing image analysis:', error);
  }
}

testImageAnalysis();