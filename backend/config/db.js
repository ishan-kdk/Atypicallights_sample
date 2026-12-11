
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is missing in .env");
    }

    // Safely inspect the URI without exposing credentials
    const parsedURI = new URL(mongoURI);

    console.log("========== DATABASE DEBUG ==========");
    console.log("Protocol:", parsedURI.protocol);
    console.log("Hostname:", parsedURI.hostname);
    console.log("Port:", parsedURI.port || "None");
    console.log("Database:", parsedURI.pathname);
    console.log("====================================");

    if (
      parsedURI.protocol === "mongodb+srv:" &&
      parsedURI.port !== ""
    ) {
      throw new Error(
        "Invalid MongoDB Atlas URI: Remove the port number."
      );
    }

    await mongoose.connect(mongoURI);

    console.log("✅ MongoDB Connected Successfully!");

  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;
