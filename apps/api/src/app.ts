import express from 'express';

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({
      success: true,
      data: {
        status: 'ok',
        service: 'stockflow-api',
      },
      error: null,
      meta: null,
    });
  });

  return app;
}
