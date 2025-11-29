import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getUserProfile,
  updateProfilePicture,
  sendResetLinkController,
  resetPasswordController,
} from "../controllers/userController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Auth routes
router.post("/signup", registerUser);
router.post("/login", loginUser);
router.post("/logout", isAuthenticated, logoutUser);
router.get("/profile", isAuthenticated, getUserProfile);
router.put("/profile-pic", isAuthenticated, upload.single("profileImage"), updateProfilePicture);
// Route: Send reset link to user's email
router.post("/send-reset-link", sendResetLinkController);
// Route: Reset password with token
router.post("/reset-password/:token", resetPasswordController);
export default router;
