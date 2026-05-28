import { Router } from 'express';
import { createUser, findUserByEmail } from './auth.repository.js';
import { isValidEmail } from './email.js';

export const authRouter = Router();

authRouter.get('/signup', (_req, res) => {
  res.status(200).send(`<!doctype html>
<html>
  <body>
    <h1>Sign Up</h1>
    <form method="post" action="/signup">
      <label>Email <input type="email" name="email" /></label><br/>
      <label>Password <input type="password" name="password" /></label><br/>
      <button type="submit">Create account</button>
    </form>
  </body>
</html>`);
});

authRouter.post('/api/auth/signup', (req, res) => {
  const email = String(req.body.email || '').trim();
  const password = String(req.body.password || '');

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (findUserByEmail(email)) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const user = createUser(email, password);
  req.session.userId = user.id;

  return res.status(201).json({ id: user.id, email: user.email, redirectTo: '/dashboard' });
});

authRouter.post('/signup', (req, res) => {
  const email = String(req.body.email || '').trim();
  const password = String(req.body.password || '');

  if (!isValidEmail(email)) {
    return res.status(400).send('Please enter a valid email address.');
  }

  if (!password) {
    return res.status(400).send('Password is required.');
  }

  if (findUserByEmail(email)) {
    return res.status(409).send('An account with this email already exists.');
  }

  const user = createUser(email, password);
  req.session.userId = user.id;
  return res.redirect(302, '/dashboard');
});