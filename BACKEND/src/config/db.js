import mongoose from "mongoose";

let isConnecting = false;

const connectDB = async () => {
  if (isConnecting) return;

  isConnecting = true;

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4, // 🔥 FIXES EAI_AGAIN (DNS / WiFi issue)
      autoIndex: true,
    });

    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);

    // Retry after 5 seconds
    setTimeout(() => {
      isConnecting = false;
      connectDB();
    }, 5000);
  }
};

/* ================= CONNECTION EVENTS ================= */

mongoose.connection.on("connected", () => {
  console.log("🟢 MongoDB connected");
});

mongoose.connection.on("disconnected", () => {
  console.log("⚠️ MongoDB disconnected. Waiting to reconnect...");
});

mongoose.connection.on("reconnected", () => {
  console.log("🔁 MongoDB reconnected");
});

mongoose.connection.on("error", (err) => {
  console.error("❌ MongoDB error:", err.message);
});

/* ================= PREVENT NODE CRASH ================= */

// 🔥 VERY IMPORTANT — prevents app from crashing
process.on("unhandledRejection", (reason) => {
  console.error("❌ Unhandled Rejection:", reason);
});

process.on("uncaughtException", (err) => {
  console.error("❌ Uncaught Exception:", err);
});

export default connectDB;
