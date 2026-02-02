/* // lib/db.ts
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  return mongoose.connect(MONGODB_URI);
}
 */

// lib/db.ts
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

/**
 * Simple MongoDB connection helper for Next.js.
 */
export async function connectDB() {
  // 0 = disconnected
  // 1 = connected
  // 2 = connecting
  // 3 = disconnecting

  if (mongoose.connection.readyState === 1 || mongoose.connection.readyState === 2) {
    // Already connected or connecting
    return mongoose.connection;
  }

  const conn = await mongoose.connect(MONGODB_URI);
  return conn;
}
