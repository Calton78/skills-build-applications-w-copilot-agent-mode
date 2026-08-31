"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const database_1 = require("./config/database");
const app = (0, express_1.default)();
const port = Number(process.env.PORT || 8000);
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'octofit-tracker-backend' });
});
app.get('/api/users', (_req, res) => {
    res.json({ users: [] });
});
app.get('/api/teams', (_req, res) => {
    res.json({ teams: [] });
});
app.get('/api/activities', (_req, res) => {
    res.json({ activities: [] });
});
app.get('/api/leaderboard', (_req, res) => {
    res.json({ leaderboard: [] });
});
app.get('/api/workouts', (_req, res) => {
    res.json({ workouts: [] });
});
(0, database_1.connectToDatabase)()
    .then(() => {
    app.listen(port, '0.0.0.0', () => {
        console.log(`OctoFit Tracker API listening on port ${port}`);
    });
})
    .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
});
