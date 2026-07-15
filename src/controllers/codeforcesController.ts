import { Request, Response, NextFunction } from 'express';
import { CodeforcesService } from '../services/codeforces/codeforcesService';
import { Logger } from '../utils/logger';
import { handleError } from '../utils/errors';

export class CodeforcesController {
  constructor(private readonly codeforcesService: CodeforcesService) {}

  fetch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      Logger.info('Codeforces fetch request');
      const payload = await this.codeforcesService.fetchProfile();
      res.status(200).json({ codeforces: payload });
    } catch (error) {
      next(handleError(error));
    }
  };
}
