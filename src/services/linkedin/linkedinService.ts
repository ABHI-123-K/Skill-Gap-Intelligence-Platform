export class LinkedInService {
  async submitProfile(summary: string): Promise<Record<string, unknown>> {
    return {
      profile: {
        summary,
        source: 'manual-input'
      }
    };
  }
}
