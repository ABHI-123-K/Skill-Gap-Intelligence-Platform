import { Request, Response, NextFunction } from 'express';
import { LinkedInService } from '../services/linkedin/linkedinService';
import { Logger } from '../utils/logger';
import { handleError } from '../utils/errors';

export class LinkedInController {
  constructor(private readonly linkedInService: LinkedInService) {}

  submit = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { summary } = req.body;
      Logger.info('LinkedIn submission request');
      const payload = await this.linkedInService.submitProfile(summary);
      res.status(200).json({ linkedin: payload });
    } catch (error) {
      next(handleError(error));
    }
  };
}
