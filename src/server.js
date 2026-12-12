import app from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 3000;

async function startServer() {
    try{
        await connectDB();
        app.listen(PORT, ()=> {
            console.log(`Goji server running on http://localhost:${PORT}`);
        });
    } catch(error){
        console.error('Failed to start Server:', error.message);
        process.exit(1);
    }
}

startServer();