import express from "express";
import {
  createPrompt,
  getPrompts,
  getPromptById,
  updatePrompt,
  deletePrompt
} from "../controllers/prompt.controller.js";

import {
  authMiddleware,
  isAdmin
} from "../middleware/auth.middleware.js";

const router = express.Router();

// 🔐 All prompt routes require login
router.use(authMiddleware);

// Create prompt (Admin & Editor)
router.post("/", createPrompt);

// Get all prompts (Admin & Editor)
router.get("/", getPrompts);

// Get single prompt (Admin & Editor)
router.get("/:id", getPromptById);

// Update prompt (Admin OR owner – checked in controller)
router.put("/:id", updatePrompt);

// Delete prompt (Admin ONLY)
router.delete("/:id", deletePrompt);

export default router;
