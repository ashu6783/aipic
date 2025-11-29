import express from "express";
import {
  createResponse,
  getMyResponses,
  getResponseById,
  deleteResponse,
} from "../controllers/responseController.js";
import isAthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

// Create a new response
router.post("/", isAthenticated, createResponse);

// Get all responses of the authenticated user
router.get("/my", isAthenticated, getMyResponses);

// Get a single response by ID
router.get("/:id", isAthenticated, getResponseById);

// Delete a response by ID
router.delete("/:id", isAthenticated, deleteResponse);

export const responseRoute=router;
