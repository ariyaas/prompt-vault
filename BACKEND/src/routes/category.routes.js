import express from "express";
import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory
} from "../controllers/category.controller.js";

import {
  authMiddleware,
  isAdmin
} from "../middleware/auth.middleware.js";

const router = express.Router();

// 🔐 All category routes require login
router.use(authMiddleware);

// Get all categories (Admin & Editor)
router.get("/", getCategories);

// Create category (Admin ONLY)
router.post("/", isAdmin, createCategory);

// Update category (Admin ONLY)
router.put("/:id", isAdmin, updateCategory);

// Delete category (Admin ONLY)
router.delete("/:id", isAdmin, deleteCategory);

export default router;
