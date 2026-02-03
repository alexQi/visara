import axios from 'axios';
// @ts-ignore
import type { AxiosInstance } from 'axios';
import ConfigManager from '../utils/config';
import { ImageProcessingRequest, ImageAnalysisResult, UIComponent, CSSStyles, LayoutInfo, ResponsiveBreakpoint, AccessibilityInfo, ReactComponentStructure, VueComponentStructure } from '../models';
import CacheManager from '../utils/cache';

interface QwenVlResponse {
  output?: {
    text: string;
    choices?: Array<{
      message: {
        content: Array<{
          text: string;
        }> | string;
      };
    }>;
  };
  choices?: Array<{
    message: {
      content: Array<{
        text: string;
      }> | string;
    };
  }>;
  usage?: {
    input_tokens: number;
    output_tokens: number;
    total_tokens: number;
  };
}

// Specialized prompts for different analysis modes
const PROMPT_TEMPLATES = {
  detailed_description: "详细描述这张图片的内容，包括场景、物体、人物、文字等所有可见元素。",
  frontend_ui_analysis: "作为前端开发专家，对这张UI原型图进行极其详细的分析：1. 组件层次结构：识别所有UI组件及其嵌套关系。2. CSS样式系统：提取颜色调色板、排版系统、间距系统、边框圆角等属性。3. 布局信息：确定布局容器类型（Flexbox/Grid），提供具体配置值。4. 交互状态：识别hover、active、focus、disabled等状态下的样式变化。5. 可访问性：检查语义化结构、对比度比率、焦点管理。6. 响应式设计：识别断点值和布局变化。请以JSON格式返回详细数据。",
  react_component_generation: "作为UI/UX分析师，对这张UI原型图进行极其详细的视觉和布局描述，不要生成任何代码。专注于描述：1. 整体布局结构和组件层次。2. 精确的视觉元素位置、尺寸和间距。3. 详细的颜色方案（主色、辅助色、背景色、文字色等）。4. 字体和排版细节（字体族、字号、字重、行高）。5. 组件样式（边框、圆角、阴影、背景）。6. 布局模式（Flexbox/Grid的具体配置）。7. 响应式行为和断点。8. 交互状态的视觉表现。提供全面、详细的纯文本描述，不包含任何代码。",
  css_style_extraction: "作为UI/UX分析师，对这张UI原型图进行极其详细的样式描述，不要生成任何CSS代码。专注于描述：1. 完整的颜色调色板和使用场景。2. 详细的排版系统（字体族、字号层级、字重、行高、字母间距）。3. 精确的间距系统（padding、margin、gap的具体值和使用场景）。4. 边框、圆角、阴影等装饰属性的详细描述。5. 响应式样式变化和断点。6. 可访问性考虑（对比度、焦点可见性）。提供全面、详细的纯文本描述，不包含任何代码。",
  ui_component_inventory: "作为UI/UX分析师，对这张UI原型图进行极其详细的组件清单描述，不要生成任何代码。专注于描述：1. 所有UI组件的完整分类和清单。2. 每个组件的详细属性（类型、位置、尺寸、文本内容）。3. 组件间的嵌套关系和层次结构。4. 支持的交互状态（默认、hover、active、focus、disabled）。5. 组件变体（大小、颜色、样式变体）。6. 语义化角色和可访问性信息。提供全面、详细的纯文本描述，不包含任何代码。",
  responsive_design_analysis: "作为UI/UX分析师，对这张UI原型图进行极其详细的响应式设计描述，不要生成任何代码。专注于描述：1. 所有响应式断点的具体像素值和对应的设备类型。2. 每个断点下布局结构的详细变化。3. 不同屏幕尺寸下组件行为和样式的具体变化。4. 移动端特有的交互模式和优化考虑。5. 触摸目标的大小和间距要求。6. 性能和加载优化考虑。提供全面、详细的纯文本描述，不包含任何代码。",
  object_detection: "识别并列出这张图片中所有的物体，包括它们的位置、大小和置信度。",
  text_extraction: "提取这张图片中所有的可见文本内容，保持原始的顺序和格式。",
  scene_understanding: "提供对这张图片场景的高层次理解，包括上下文、用途和整体氛围。"
};

class QwenVlService {
  private client: AxiosInstance;
  private config;
  private cacheManager: CacheManager;

  constructor() {
    this.config = ConfigManager.getInstance().getConfig();
    this.cacheManager = CacheManager.getInstance();
    
    this.client = axios.create({
      baseURL: this.config.qwenVlApiBaseUrl,
      headers: {
        'Authorization': `Bearer ${this.config.qwenVlApiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 30000
    });
  }

  async analyzeImage(request: ImageProcessingRequest): Promise<ImageAnalysisResult> {
    const cacheKey = this.cacheManager.generateImageCacheKey(request);
    
    if (this.cacheManager.has(cacheKey)) {
      return this.cacheManager.get<ImageAnalysisResult>(cacheKey)!;
    }

    try {
      const payload = this.preparePayload(request);
      
      const startTime = Date.now();
      const response = await this.client.post<QwenVlResponse>('/generation', payload);
      const processingTime = Date.now() - startTime;

      const result = this.parseResponse(response.data, processingTime, request);
      
      this.cacheManager.set(cacheKey, result, this.config.cacheTtl);
      
      return result;
    } catch (error) {
      console.error('Error analyzing image with Qwen-VL Plus:', error);
      throw new Error(`Failed to analyze image: ${(error as Error).message}`);
    }
  }

  private preparePayload(request: ImageProcessingRequest) {
    let imageInput;
    if (request.imageUrl) {
      imageInput = request.imageUrl;
    } else if (request.imageBase64) {
      const mimeType = request.mimeType || 'image/jpeg';
      imageInput = `data:${mimeType};base64,${request.imageBase64}`;
    } else {
      throw new Error('Either imageUrl or imageBase64 must be provided');
    }

    let prompt = request.prompt || '详细描述这张图片的内容，包括场景、物体、人物、文字等所有可见元素。';
    
    if (request.prompt && PROMPT_TEMPLATES[request.prompt as keyof typeof PROMPT_TEMPLATES]) {
      prompt = PROMPT_TEMPLATES[request.prompt as keyof typeof PROMPT_TEMPLATES];
    }

    return {
      model: request.model || 'qwen-vl-plus',
      input: {
        messages: [
          {
            role: 'user',
            content: [
              {
                image: imageInput
              },
              {
                text: prompt
              }
            ]
          }
        ]
      },
      parameters: {
        temperature: request.temperature !== undefined ? request.temperature : 0.7,
        max_tokens: request.maxTokens || 2000
      }
    };
  }

  private parseResponse(response: QwenVlResponse, processingTime: number, originalRequest: ImageProcessingRequest): ImageAnalysisResult {
    let description = 'No description available';
    if (response.output && response.output.text) {
      description = response.output.text;
    } else if (typeof response.output === 'string') {
      description = response.output;
    } else if (response.output && response.output.choices && response.output.choices[0]?.message?.content) {
      const content = response.output.choices[0].message.content;
      if (Array.isArray(content) && content[0]?.text) {
        description = content[0].text;
      } else if (typeof content === 'string') {
        description = content;
      }
    } else if (response.choices && response.choices[0]?.message?.content) {
      const content = response.choices[0].message.content;
      if (Array.isArray(content) && content[0]?.text) {
        description = content[0].text;
      } else if (typeof content === 'string') {
        description = content;
      }
    }
    
    const result: ImageAnalysisResult = {
      description,
      objects: [],
      sceneUnderstanding: description,
      metadata: {
        processingTime,
        modelUsed: 'qwen-vl-plus',
        imageSize: {
          width: 0,
          height: 0
        },
        mimeType: 'image/jpeg'
      }
    };

    return result;
  }
}

export default QwenVlService;