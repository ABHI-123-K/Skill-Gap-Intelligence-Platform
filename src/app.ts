import express, { Request, Response, NextFunction } from 'express';
import router from './routes';
import { env } from './config/environment';
import { Logger } from './utils/logger';
import { AppError, handleError } from './utils/errors';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const error = handleError(err);
  Logger.error('Unhandled error', error);
  res.status(error.statusCode).json({ message: error.message, details: error.details });
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(env.PORT, () => {
  Logger.info(`Server started on port ${env.PORT}`);
});
