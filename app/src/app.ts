import express from 'express';
import session from 'express-session';
import { authRouter } from './features/auth/auth.routes.js';
import { dashboardRouter } from './features/dashboard/dashboard.routes.js';

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(
    session({
      secret: process.env.SESSION_SECRET || 'dev-secret',
      resave: false,
      saveUninitialized: false,
      cookie: { httpOnly: true }
    })
  );

  app.get('/health', (_req, res) => {
    res.status(200).json({ ok: true });
  });

  app.use(authRouter);
  app.use(dashboardRouter);

  return app;
}