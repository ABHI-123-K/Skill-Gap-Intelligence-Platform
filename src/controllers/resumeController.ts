import { Request, Response, NextFunction } from 'express';
import { ResumeService } from '../services/resume/resumeService';
import { Logger } from '../utils/logger';
import { handleError } from '../utils/errors';

export class ResumeController {
  constructor(private readonly resumeService: ResumeService) {}

  uploadFile = this.resumeService.upload;

  upload = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.file) {
        res.status(400).json({ message: 'No file uploaded' });
        return;
      }
      Logger.info('Resume upload request', { fileName: req.file.originalname });
      const payload = await this.resumeService.extractText(req.file);
      res.status(200).json({ resume: payload });
    } catch (error) {
      next(handleError(error));
    }
  };
}
