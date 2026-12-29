import mongoose from "mongoose";

const cached = globalThis._mongooseCache || (globalThis._mongooseCache = { conn: null, promise: null });

const connectMongoDB = async () => {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI environment variable is not defined");
    }

    // readyState: 0=disconnected, 1=connected, 2=connecting, 3=disconnecting
    if (mongoose.connection.readyState === 1) {
        cached.conn = mongoose.connection;
        return cached.conn;
    }

    // If a previous connection dropped, clear the stale cached promise
    if (mongoose.connection.readyState === 0) {
        cached.conn = null;
        cached.promise = null;
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(uri, {
                serverSelectionTimeoutMS: 10000,
                maxPoolSize: 10,
                minPoolSize: 1,
                socketTimeoutMS: 20000,
            })
            .then((mongooseInstance) => {
                console.log("MongoDB Connected to the Ecommerce App");
                return mongooseInstance.connection;
            })
            .catch((error) => {
                cached.promise = null;
                throw error;
            });
    }

    try {
        cached.conn = await cached.promise;
        return cached.conn;
    } catch (error) {
        cached.conn = null;
        cached.promise = null;
        console.error("MongoDB connection error:", error.message);
        throw error;
    }
};

export default connectMongoDB;