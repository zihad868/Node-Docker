import express from 'express';
import type { Request, Response } from 'express';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Node server is running.');
});

app.get('/home', (req: Request, res: Response) => {
    res.send('This is home page.');
});

app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', uptime: process.uptime() });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
