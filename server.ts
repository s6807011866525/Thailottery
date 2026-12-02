import express from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const ADMIN_PASS = process.env.ADMIN_PASSCODE || 'Piratesworld123$$';

  // Secure server-side admin authentication route (keeps password out of client bundle)
  app.post('/api/admin-login', (req, res) => {
    const { passcode } = req.body;
    if (passcode === ADMIN_PASS) {
      res.json({ success: true });
    } else {
      res.status(401).json({ success: false, error: 'Invalid passcode' });
    }
  });

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
