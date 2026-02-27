import express from "express";
import {
  getAllUsers,
  getUserById,
  deleteUser,
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// 🔹 Admin - Get All Users
router.get("/", protect, adminOnly, getAllUsers);

// 🔹 Admin - Get Single User
router.get("/:id", protect, adminOnly, getUserById);

// 🔹 Admin - Delete User
router.delete("/:id", protect, adminOnly, deleteUser);

export default router;