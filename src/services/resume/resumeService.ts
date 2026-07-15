import multer from 'multer';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import { AppError } from '../../utils/errors';
import { Logger } from '../../utils/logger';

const upload = multer({ storage: multer.memoryStorage() });

export class ResumeService {
  upload = upload.single('file');

  async extractText(file: Express.Multer.File): Promise<Record<string, unknown>> {
    const ext = file.originalname.toLowerCase();
    let text = '';

    try {
      if (ext.endsWith('.pdf')) {
        const data = await pdfParse(file.buffer);
        text = data.text;
      } else if (ext.endsWith('.docx')) {
        const result = await mammoth.extractRawText({ buffer: file.buffer });
        text = result.value;
      } else {
        throw new AppError('Unsupported file type', 400);
      }

      Logger.info('Resume text extracted', { length: text.length });
      return {
        fileName: file.originalname,
        mimeType: file.mimetype,
        rawText: text,
        wordCount: text.split(/\s+/).filter(Boolean).length
      };
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError('Unable to extract resume text', 400, error);
    }
  }
}
