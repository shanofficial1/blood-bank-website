import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("⚠️ MONGODB_URI environment variable not found. Fallback to in-memory/JSON store for demo purposes.");
    return false;
  }

  try {
    const conn = await mongoose.connect(uri);
    isConnected = true;
    console.log(`📡 MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    console.warn("⚠️ Falling back to in-memory/JSON store for demo purposes.");
    return false;
  }
}

export function getIsConnected() {
  return isConnected;
}
