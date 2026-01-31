import express from "express";
import {
  login,
  adminExists,
  changePassword
} from "../controllers/auth.controller.js";
import { setupAdmin } from "../controllers/auth.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();


router.post("/setup-admin", setupAdmin);

router.post("/login", login);
router.get("/admin-exists", adminExists);
router.post("/change-password", authMiddleware, changePassword);

export default router;
