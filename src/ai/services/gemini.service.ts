import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { ConfigService } from '@nestjs/config';
import { Env } from '../../env.model';
import { AiService } from '../interfaces/ai-service.interface';

@Injectable()
export class GeminiService extends AiService {
  private readonly ai: GoogleGenAI;

  constructor(configService: ConfigService<Env>) {
    super();
    const apiKey = configService.get('GEMINI_API_KEY', { infer: true });
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set');
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  async generateSummary(content: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: content,
      config: {
        systemInstruction: 'You are a helpful assistant that generates summaries for blog posts. You should generate a summary with 200 characters or less.',
      },
    });

    if (!response.text) {
      throw new Error('Failed to generate summary from Gemini');
    }
    return response.text.trim();
  }

  async generateImage(text: string): Promise<string> {
    const prompt = `Generate an image for a blog post about: ${text}`;
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
      config: {
        responseModalities: ['IMAGE', 'TEXT'],
      },
    });

    const imagePart = response.candidates?.[0]?.content?.parts?.find((part) => part.inlineData?.mimeType?.startsWith('image/'));

    if (!imagePart?.inlineData?.data) {
      throw new Error('Failed to generate image from Gemini');
    }

    const mimeType = imagePart.inlineData.mimeType ?? 'image/png';
    return `data:${mimeType};base64,${imagePart.inlineData.data}`;
  }
}
