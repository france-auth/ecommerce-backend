import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ message: "MongoDB connected 🎉" });
  } catch (error) {
    console.error("DB connection error:", error);
    return NextResponse.json(
      {
        message: "Failed to connect to MongoDB",
        error: (error as Error).message,
      },
      { status: 500 }
    );
  }
}
