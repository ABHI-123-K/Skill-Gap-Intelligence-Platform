import { CANONICAL_SKILL_CATEGORIES, CANONICAL_SKILLS } from '../../constants/taxonomy';
import { SkillRecord, SkillExtractionResult } from '../../types';
import { Logger } from '../../utils/logger';
import { fuzzySimilarity } from '../../utils/rapidFuzz';

export class SkillExtractionService {
  extract(payload: Record<string, unknown>, userId: string): SkillExtractionResult {
    const sourceSummary = {
      github: Boolean((payload.github as Record<string, unknown>)?.profile || (payload.github as Record<string, unknown>)?.repositories),
      resume: Boolean((payload.resume as Record<string, unknown>)?.rawText),
      leetcode: Boolean((payload.leetcode as Record<string, unknown>)?.profile),
      codeforces: Boolean((payload.codeforces as Record<string, unknown>)?.profile),
      linkedin: Boolean((payload.linkedin as Record<string, unknown>)?.profile)
    };

    const text = this.flattenPayload(payload);
    const candidates = this.normalizeCandidates(text);
    const deduped = this.deduplicate(candidates);

    const skills: SkillRecord[] = deduped.map((skill) => ({
      skill: skill.name,
      category: this.resolveCategory(skill.name),
      evidence_source: this.resolveEvidenceSources(payload, skill.name),
      strength: this.scoreStrength(skill.score),
      recency: new Date().toISOString().slice(0, 10)
    }));

    Logger.info('Skills extracted locally', { userId, count: skills.length });
    return {
      userId,
      extractedAt: new Date().toISOString(),
      skills,
      sourceSummary
    };
  }

  private flattenPayload(payload: Record<string, unknown>): string {
    return JSON.stringify(payload).toLowerCase();
  }

  private normalizeCandidates(text: string): Array<{ name: string; score: number }> {
    const detected = new Set<string>();
    const matches: Array<{ name: string; score: number }> = [];

    for (const skill of CANONICAL_SKILLS) {
      const ratio = this.similarity(text, skill);
      if (ratio >= 0.6) {
        detected.add(skill);
        matches.push({ name: skill, score: ratio });
      }
    }

    return matches;
  }

  private deduplicate(candidates: Array<{ name: string; score: number }>): Array<{ name: string; score: number }> {
    const unique = new Map<string, { name: string; score: number }>();
    for (const candidate of candidates) {
      const existing = unique.get(candidate.name);
      if (!existing || candidate.score > existing.score) {
        unique.set(candidate.name, candidate);
      }
    }
    return Array.from(unique.values());
  }

  private resolveCategory(skill: string): string {
    return CANONICAL_SKILL_CATEGORIES[skill] || 'General';
  }

  private resolveEvidenceSources(payload: Record<string, unknown>, skill: string): string[] {
    const sources: string[] = [];
    const values = Object.entries(payload).map(([, value]) => JSON.stringify(value).toLowerCase());
    const text = values.join(' ');
    if (text.includes(skill)) {
      if (payload.github && JSON.stringify(payload.github).toLowerCase().includes(skill)) sources.push('GitHub');
      if (payload.resume && JSON.stringify(payload.resume).toLowerCase().includes(skill)) sources.push('Resume');
      if (payload.leetcode && JSON.stringify(payload.leetcode).toLowerCase().includes(skill)) sources.push('LeetCode');
      if (payload.codeforces && JSON.stringify(payload.codeforces).toLowerCase().includes(skill)) sources.push('Codeforces');
      if (payload.linkedin && JSON.stringify(payload.linkedin).toLowerCase().includes(skill)) sources.push('LinkedIn');
    }
    return sources.length ? sources : ['Unknown'];
  }

  private scoreStrength(score: number): number {
    return Number(Math.min(0.99, Math.max(0.4, score)).toFixed(2));
  }

  private similarity(text: string, skill: string): number {
    return fuzzySimilarity(text, skill);
  }
}
