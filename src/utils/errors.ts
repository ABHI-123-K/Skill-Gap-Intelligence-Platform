export class AppError extends Error {
  constructor(message: string, public readonly statusCode: number = 500, public readonly details?: unknown) {
    super(message);
    this.name = 'AppError';
  }
}

export const handleError = (error: unknown): { statusCode: number; message: string; details?: unknown } => {
  if (error instanceof AppError) {
    return { statusCode: error.statusCode, message: error.message, details: error.details };
  }

  if (error instanceof Error) {
    return { statusCode: 500, message: 'Internal server error', details: error.message };
  }

  return { statusCode: 500, message: 'Internal server error', details: error };
};
