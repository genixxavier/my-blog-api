import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OpenaiService } from './services/openai.service';
import { GeminiService } from './services/gemini.service';
import { AiService } from './interfaces/ai-service.interface';
import { Env } from '../env.model';

@Module({
  providers: [
    OpenaiService,
    GeminiService,
    {
      provide: AiService,
      useFactory: (configService: ConfigService<Env>, openaiService: OpenaiService, geminiService: GeminiService): AiService => {
        const provider = configService.get('AI_PROVIDER', { infer: true }) || 'openai';
        return (provider.toLowerCase() === 'gemini' ? geminiService : openaiService) as AiService;
      },
      inject: [ConfigService, OpenaiService, GeminiService],
    },
  ],
  exports: [AiService],
})
export class AiModule {}
