import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

async function connectDB() {
    const url = process.env.DATABASE_URL
    try {
        const connection = await mongoose.connect(process.env.DATABASE_URL);

        console.log("Connected to MongoDB");
        // console.log("Database Name:", connection.connection.name);
        // console.log("Host:", connection.connection.host);
        // console.log("Port:", connection.connection.port);
    } catch (error) {
        console.log(error)
    }
}

export default connectDB;