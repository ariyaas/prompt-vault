import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Routes
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import promptRoutes from "./routes/prompt.routes.js";

dotenv.config();

const app = express();

// 🔧 Middleware
app.use(cors());
app.use(express.json());

// 🧭 Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/prompts", promptRoutes);

// 🟢 Health check
app.get("/", (req, res) => {
  res.json({ message: "Prompt Vault API running 🚀" });
});

// ❌ 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;
