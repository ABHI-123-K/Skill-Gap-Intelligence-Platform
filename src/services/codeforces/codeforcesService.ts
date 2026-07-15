export class CodeforcesService {
  async fetchProfile(): Promise<Record<string, unknown>> {
    return {
      profile: {
        username: 'sample-user',
        rating: 1700,
        maxRating: 1900,
        rank: 'specialist',
        contestHistory: [
          { contestId: 1, rating: 1700 },
          { contestId: 2, rating: 1750 }
        ],
        problemStats: {
          solved: 240,
          attempted: 320
        }
      }
    };
  }
}
