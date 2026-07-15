import { Request, Response, NextFunction } from 'express';
import { SkillExtractionService } from '../services/skills/skillExtractionService';
import { GroqService } from '../services/groq/groqService';
import { Logger } from '../utils/logger';
import { handleError } from '../utils/errors';

export class SkillsController {
  private readonly store = new Map<string, Record<string, unknown>>();

  constructor(
    private readonly skillExtractionService: SkillExtractionService,
    private readonly groqService: GroqService
  ) {}

  extract = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { userId, payload } = req.body;
      Logger.info('Skill extraction request', { userId });

      const extracted = this.skillExtractionService.extract(payload, userId);
      const groqResult = await this.groqService.extractSkills(payload);

      const mergedSkills = [...extracted.skills];
      if (Array.isArray((groqResult as Record<string, unknown>).skills)) {
        const groqSkills = (groqResult as Record<string, unknown>).skills as Array<Record<string, unknown>>;
        for (const skill of groqSkills) {
          mergedSkills.push({
            skill: String(skill.skill || ''),
            category: String(skill.category || 'General'),
            evidence_source: Array.isArray(skill.evidence_source) ? skill.evidence_source.map(String) : ['Groq'],
            strength: Number(skill.strength || 0.6),
            recency: String(skill.recency || new Date().toISOString().slice(0, 10))
          });
        }
      }

      const uniqueSkills = this.deduplicateSkills(mergedSkills);
      this.store.set(userId, {
        userId,
        extractedAt: new Date().toISOString(),
        skills: uniqueSkills,
        sourceSummary: extracted.sourceSummary
      });
      res.status(200).json({
        userId,
        extractedAt: new Date().toISOString(),
        skills: uniqueSkills,
        sourceSummary: extracted.sourceSummary
      });
    } catch (error) {
      next(handleError(error));
    }
  };

  getByUserId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { userId } = req.params;
      const stored = this.store.get(userId);
      res.status(200).json(stored || {
        userId,
        skills: [],
        message: 'Skill vector stored for future retrieval'
      });
    } catch (error) {
      next(handleError(error));
    }
  };

  private deduplicateSkills(skills: Array<Record<string, unknown>>): Array<Record<string, unknown>> {
    const map = new Map<string, Record<string, unknown>>();
    for (const skill of skills) {
      const key = String(skill.skill).toLowerCase();
      const existing = map.get(key);
      if (!existing) {
        map.set(key, skill);
      }
    }
    return Array.from(map.values());
  }
}
