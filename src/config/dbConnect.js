import mongoose from "mongoose";

const MONGO_URL = process.env.MONGO_URL  || "mongodb+srv://Indyte:Mohit%40123@indyte.jrs3sal.mongodb.net/chat?retryWrites=true&w=majority&appName=Indyte";
const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("Database connected");
    } catch (error) {
        console.log("Database connection failed", error);
    }
};

export default connectDB;