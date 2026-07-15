import axios from 'axios';
import { env } from '../../config/environment';
import { AppError } from '../../utils/errors';
import { Logger } from '../../utils/logger';

export class GroqService {
  private readonly client = axios.create({
    timeout: env.REQUEST_TIMEOUT_MS,
    headers: {
      Authorization: `Bearer ${env.GROQ_API_KEY || ''}`,
      'Content-Type': 'application/json'
    }
  });

  async extractSkills(payload: Record<string, unknown>): Promise<Record<string, unknown>> {
    if (!env.GROQ_API_KEY) {
      return {
        skills: [],
        note: 'Groq API key not configured; returning empty extraction'
      };
    }

    const prompt = `You are extracting a normalized skill vector from a multi-source candidate profile. Return ONLY valid JSON with an array field named skills. Each skill object must contain: skill, category, evidence_source, strength, recency. Use canonical categories and include date as YYYY-MM-DD.\nInput:${JSON.stringify(payload)}`;

    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        const { data } = await this.client.post('https://api.groq.com/openai/v1/chat/completions', {
          model: env.GROQ_MODEL,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.2
        });

        const content = data?.choices?.[0]?.message?.content || '';
        const parsed = this.parseJson(content);
        Logger.info('Groq extraction completed', { attempt });
        return parsed;
      } catch (error) {
        Logger.error(`Groq extraction attempt ${attempt} failed`, error);
        if (attempt === 3) {
          throw new AppError('Groq extraction failed after retries', 502, error);
        }
      }
    }

    return { skills: [] };
  }

  private parseJson(content: string): Record<string, unknown> {
    const cleaned = content.trim();
    const match = cleaned.match(/\{[\s\S]*\}/);
    const candidate = match ? match[0] : cleaned;
    try {
      return JSON.parse(candidate);
    } catch {
      throw new AppError('Invalid JSON response from Groq', 502);
    }
  }
}
