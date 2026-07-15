import dotenv from 'dotenv';

dotenv.config();

export interface EnvConfig {
  PORT: number;
  GROQ_API_KEY?: string;
  GROQ_MODEL: string;
  REQUEST_TIMEOUT_MS: number;
  ENABLE_EXTERNAL_APIS: boolean;
}

export const env: EnvConfig = {
  PORT: Number(process.env.PORT || 3000),
  GROQ_API_KEY: process.env.GROQ_API_KEY || undefined,
  GROQ_MODEL: process.env.GROQ_MODEL || 'llama-3.1-8b-instant',
  REQUEST_TIMEOUT_MS: Number(process.env.REQUEST_TIMEOUT_MS || 10000),
  ENABLE_EXTERNAL_APIS: process.env.ENABLE_EXTERNAL_APIS !== 'false'
};
