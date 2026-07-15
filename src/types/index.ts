export interface Layer1Payload {
  github: Record<string, unknown>;
  resume: Record<string, unknown>;
  leetcode: Record<string, unknown>;
  codeforces: Record<string, unknown>;
  linkedin: Record<string, unknown>;
}

export interface SkillRecord {
  skill: string;
  category: string;
  evidence_source: string[];
  strength: number;
  recency: string;
}

export interface SkillExtractionResult {
  userId: string;
  extractedAt: string;
  skills: SkillRecord[];
  sourceSummary: {
    github: boolean;
    resume: boolean;
    leetcode: boolean;
    codeforces: boolean;
    linkedin: boolean;
  };
}
