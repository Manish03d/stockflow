import request from 'supertest';
import { createApp } from './app';

describe('GET /health', () => {
  it('returns standard API envelope with status ok', async () => {
    const app = createApp();
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      data: {
        status: 'ok',
        service: 'stockflow-api',
      },
      error: null,
      meta: null,
    });
  });
});
