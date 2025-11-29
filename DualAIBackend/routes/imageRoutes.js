import express from "express";
import {
  generateAndSaveImage,
  getAllImages,
  getImageById,
  updateImage,
  deleteImage,
} from "../controllers/imageController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

router.post("/generate", isAuthenticated, generateAndSaveImage);
router.get("/", isAuthenticated, getAllImages);
router.get("/:id", isAuthenticated, getImageById);
router.put("/:id", isAuthenticated, updateImage);
router.delete("/:id", isAuthenticated, deleteImage);

export default router;
