import express from "express";
import {
  createUser,
  getUsers,
  updateUser,
  toggleUserStatus,
  resetUserPassword,
  deleteUser
} from "../controllers/user.controller.js";

import { authMiddleware, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// 🔐 All user routes require login + admin
router.use(authMiddleware);
router.use(isAdmin);

// Create editor user
router.post("/", createUser);

// Get all users
router.get("/", getUsers);

// Update username
router.put("/:id", updateUser);

// Enable / Disable user
router.patch("/:id/status", toggleUserStatus);

// Reset user password
router.patch("/:id/password", resetUserPassword);

// Delete user
router.delete("/:id", deleteUser);

export default router;
