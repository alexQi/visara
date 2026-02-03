const axios = require('axios');

async function testMCP() {
  try {
    const initResponse = await axios.post('http://localhost:9451/', {
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2024-11-05",
        capabilities: {},
        clientInfo: {
          name: "test-client",
          version: "1.0.0"
        }
      }
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
        'MCP-Protocol-Version': '2024-11-05'
      }
    });
    
    console.log('Initialize response:', initResponse.data);
    
    await axios.post('http://localhost:9451/', {
      jsonrpc: "2.0",
      method: "notifications/initialized"
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
        'MCP-Protocol-Version': '2024-11-05'
      }
    });
    
    console.log('Sent initialized notification');
    
    const imagePath = '/app/6d2649b2-7b30-4150-a668-0da27477b021.png';
    const analyzeResponse = await axios.post('http://localhost:9451/', {
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: {
        name: "analyze_image",
        arguments: {
          imageUrl: imagePath
        }
      }
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
        'MCP-Protocol-Version': '2024-11-05'
      }
    });
    
    console.log('Analyze response:', analyzeResponse.data);
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

testMCP();