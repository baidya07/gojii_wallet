import express from 'express';
import expenseRoutes from './routes/expenseRoutes.js';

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

app.use('/api/expenses', expenseRoutes);

export default app;