import express, { Request, Response } from 'express';
import { connectToDatabase } from './config/database';

const app = express();
const port = Number(process.env.PORT || 8000);

app.use(express.json());

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'octofit-tracker-backend' });
});

app.get('/api/users', (_req: Request, res: Response) => {
  res.json({ users: [] });
});

app.get('/api/teams', (_req: Request, res: Response) => {
  res.json({ teams: [] });
});

app.get('/api/activities', (_req: Request, res: Response) => {
  res.json({ activities: [] });
});

app.get('/api/leaderboard', (_req: Request, res: Response) => {
  res.json({ leaderboard: [] });
});

app.get('/api/workouts', (_req: Request, res: Response) => {
  res.json({ workouts: [] });
});

connectToDatabase()
  .then(() => {
    app.listen(port, '0.0.0.0', () => {
      console.log(`OctoFit Tracker API listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
