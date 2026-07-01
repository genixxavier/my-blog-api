export interface Env {
  MYVAR: string;
  DB_HOST: string;
  DB_PORT: number;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  OPENAI_API_KEY: string;
  AI_PROVIDER?: string;
  GEMINI_API_KEY?: string;
}
