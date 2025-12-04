import express from "express";
import {
	getAllRecipes,
	getRecipeById,
	createRecipe,
	updateRecipe,
	deleteRecipe,
	toggleLikeRecipe,
	getUserRecipes,
} from "../controllers/recipeController.js";
import { protect } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Public routes
router.get("/", getAllRecipes);
router.get("/:id", getRecipeById);
router.get("/user/:userId", getUserRecipes);

// Protected routes
router.post("/", protect, upload.single("image"), createRecipe);
router.put("/:id", protect, upload.single("image"), updateRecipe);
router.delete("/:id", protect, deleteRecipe);
router.put("/:id/like", protect, toggleLikeRecipe);

export default router;
