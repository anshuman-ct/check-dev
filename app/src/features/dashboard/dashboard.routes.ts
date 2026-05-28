import { Router } from 'express';

export const dashboardRouter = Router();

dashboardRouter.get('/dashboard', (req, res) => {
  if (!req.session.userId) {
    return res.redirect(302, '/signup');
  }

  return res.status(200).send(`<!doctype html>
<html>
  <body>
    <h1>Dashboard</h1>
    <p>Welcome! Your account is ready.</p>
  </body>
</html>`);
});