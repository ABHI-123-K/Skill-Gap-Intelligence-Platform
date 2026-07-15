import axios from 'axios';
import { env } from '../../config/environment';
import { Logger } from '../../utils/logger';
import { AppError } from '../../utils/errors';

export class GitHubService {
  private readonly client = axios.create({
    timeout: env.REQUEST_TIMEOUT_MS,
    headers: { Accept: 'application/vnd.github+json' }
  });

  async fetchProfile(username: string): Promise<Record<string, unknown>> {
    if (!env.ENABLE_EXTERNAL_APIS) {
      return { username, profile: 'disabled' };
    }

    try {
      const { data } = await this.client.get(`https://api.github.com/users/${username}`);
      Logger.info('GitHub profile fetched', { username });
      return { profile: data };
    } catch (error) {
      throw new AppError('Unable to fetch GitHub profile', 502, error);
    }
  }

  async fetchRepositories(username: string): Promise<Record<string, unknown>> {
    try {
      const { data } = await this.client.get(`https://api.github.com/users/${username}/repos?per_page=10`);
      return { repositories: data };
    } catch (error) {
      throw new AppError('Unable to fetch GitHub repositories', 502, error);
    }
  }

  async fetchRepositoryData(username: string): Promise<Record<string, unknown>> {
    try {
      const repos = await this.fetchRepositories(username);
      return { repositories: repos.repositories };
    } catch (error) {
      throw new AppError('Unable to fetch GitHub repository data', 502, error);
    }
  }
}
