import request from 'supertest';
import { describe, beforeEach, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { clearUsers } from '../src/features/auth/auth.repository.js';

describe('Sign up flow', () => {
  beforeEach(() => {
    clearUsers();
  });

  it('creates account and signs in when email and password are valid', async () => {
    const app = createApp();

    const response = await request(app)
      .post('/api/auth/signup')
      .send({ email: 'user@example.com', password: 'password123' });

    expect(response.status).toBe(201);
    expect(response.body.email).toBe('user@example.com');
    expect(response.body.redirectTo).toBe('/dashboard');
    expect(response.headers['set-cookie']).toBeDefined();
  });

  it('blocks invalid email format', async () => {
    const app = createApp();

    const response = await request(app)
      .post('/api/auth/signup')
      .send({ email: 'invalid-email', password: 'password123' });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('valid email');
  });

  it('redirects to dashboard after successful form signup', async () => {
    const app = createApp();

    const response = await request(app)
      .post('/signup')
      .type('form')
      .send({ email: 'form@example.com', password: 'password123' });

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe('/dashboard');
  });
});