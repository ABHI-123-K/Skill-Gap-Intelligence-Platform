import { Request, Response, NextFunction } from 'express';
import { LeetCodeService } from '../services/leetcode/leetcodeService';
import { Logger } from '../utils/logger';
import { handleError } from '../utils/errors';

export class LeetCodeController {
  constructor(private readonly leetcodeService: LeetCodeService) {}

  fetch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      Logger.info('LeetCode fetch request');
      const payload = await this.leetcodeService.fetchProfile();
      res.status(200).json({ leetcode: payload });
    } catch (error) {
      next(handleError(error));
    }
  };
}
