import { Request, Response, NextFunction } from 'express';
import { GitHubService } from '../services/github/githubService';
import { Logger } from '../utils/logger';
import { handleError } from '../utils/errors';

export class GitHubController {
  constructor(private readonly githubService: GitHubService) {}

  fetch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { username } = req.body;
      Logger.info('GitHub fetch request', { username });
      const payload = await this.githubService.fetchProfile(username);
      res.status(200).json({ github: payload });
    } catch (error) {
      next(handleError(error));
    }
  };
}
