export class LeetCodeService {
  async fetchProfile(): Promise<Record<string, unknown>> {
    return {
      profile: {
        username: 'sample-user',
        ranking: 12000,
        totalSolved: 320,
        easySolved: 180,
        mediumSolved: 110,
        hardSolved: 30,
        contestRating: 1800,
        submissionStats: {
          ac: 500,
          total: 700
        }
      }
    };
  }
}
