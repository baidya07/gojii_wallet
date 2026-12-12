import mongoose from "mongoose";

export async function connectDB(){
    const uri = process.env.MONGODB_URI;

    if(!uri){
        throw new Error('MongoDB URI is missing in env variable');
    }

    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Atlas connected: ${conn.connection.host}`);
}