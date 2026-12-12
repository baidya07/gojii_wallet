import express from 'express';

const app = express();

app.use(express.json());

app.use(express.static('public'));

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        app: 'goji-wallet-api',
        timestamp: new Date().toISOString()
    });
});

export default app;