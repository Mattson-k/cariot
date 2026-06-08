import crypto from 'crypto';
import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { AppConfig } from './config';

export function createApp(config: AppConfig) {
  const app = express();

  app.disable('x-powered-by');
  if (config.trustProxy) {
    app.set('trust proxy', 1);
  }

  app.use((request, response, next) => {
    const requestId = request.header('x-request-id') ?? crypto.randomUUID();
    response.setHeader('x-request-id', requestId);
    next();
  });
  app.use(helmet());
  app.use(cors({
    origin: config.allowedOrigins.length > 0 ? config.allowedOrigins : false,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  }));
  app.use(express.json({ limit: '100kb' }));
  app.use(rateLimit({
    windowMs: 60_000,
    limit: 120,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
  }));

  app.get('/health', (_request, response) => {
    response.status(200).json({ status: 'ok' });
  });

  app.get('/ready', (_request, response) => {
    response.status(200).json({ status: 'ready' });
  });

  app.use((_request, response) => {
    response.status(404).json({ error: 'Not found' });
  });

  app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
    const candidateStatus = typeof error === 'object' && error !== null && 'status' in error
      ? Number(error.status)
      : 500;
    const status = candidateStatus >= 400 && candidateStatus < 500 ? candidateStatus : 500;
    if (status === 500) {
      console.error('[HTTP] Unhandled request error', error);
    }
    response.status(status).json({ error: status === 500 ? 'Internal server error' : 'Invalid request' });
  });

  return app;
}
