export abstract class AiService {
  abstract generateSummary(content: string): Promise<string>;
  abstract generateImage(prompt: string): Promise<string>;
}
