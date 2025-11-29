import express from "express";

import isAthenticated from "../middleware/isAuthenticated.js";
import { deleteVideo, getVideos, storeVideo } from "../controllers/VideoController.js";
// import isAthenticated from "../middleware/authMiddleware.js"; // 🔐 Import isAthenticated middleware

const router = express.Router();

// 🎥 Store video data (isAthenticateded route)
router.post("/store", isAthenticated, storeVideo);

// 📚 Get all videos (isAthenticateded route)
router.get("/all", isAthenticated, getVideos);

// 🗑️ Delete video by ID (isAthenticateded route)
router.delete("/delete/:id", isAthenticated, deleteVideo);

export const videoRouter = router;
