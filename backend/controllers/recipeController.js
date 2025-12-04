import Recipe from "../models/Recipe.js";
import cloudinary from "../config/cloudinary.js";

// @desc    Get all recipes
// @route   GET /api/recipes
// @access  Public
export const getAllRecipes = async (req, res) => {
	try {
		const { search, category, difficulty, tags } = req.query;

		let query = {};

		// Search by title, description, or tags
		if (search) {
			query.$text = { $search: search };
		}

		// Filter by category
		if (category) {
			query.category = category;
		}

		// Filter by difficulty
		if (difficulty) {
			query.difficulty = difficulty;
		}

		// Filter by tags
		if (tags) {
			query.tags = { $in: tags.split(",") };
		}

		const recipes = await Recipe.find(query)
			.populate("author", "username avatar")
			.sort({ createdAt: -1 });

		res.json(recipes);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// @desc    Get single recipe by ID
// @route   GET /api/recipes/:id
// @access  Public
export const getRecipeById = async (req, res) => {
	try {
		const recipe = await Recipe.findById(req.params.id).populate(
			"author",
			"username avatar"
		);

		if (!recipe) {
			return res.status(404).json({ message: "Recipe not found" });
		}

		res.json(recipe);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// @desc    Create a new recipe
// @route   POST /api/recipes
// @access  Private
export const createRecipe = async (req, res) => {
	try {
		const {
			title,
			description,
			ingredients,
			instructions,
			cookingTime,
			servings,
			difficulty,
			tags,
			category,
		} = req.body;

		// Check if image file is uploaded
		if (!req.file) {
			return res.status(400).json({ message: "Please upload an image" });
		}

		// Upload image to Cloudinary
		const b64 = Buffer.from(req.file.buffer).toString("base64");
		const dataURI = `data:${req.file.mimetype};base64,${b64}`;

		const cloudinaryResult = await cloudinary.uploader.upload(dataURI, {
			folder: "recipes",
			resource_type: "auto",
		});

		// Parse ingredients and instructions if they are strings
		const parsedIngredients =
			typeof ingredients === "string"
				? JSON.parse(ingredients)
				: ingredients;

		const parsedInstructions =
			typeof instructions === "string"
				? JSON.parse(instructions)
				: instructions;

		const parsedTags = typeof tags === "string" ? JSON.parse(tags) : tags;

		// Create recipe
		const recipe = await Recipe.create({
			title,
			description,
			image: cloudinaryResult.secure_url,
			imagePublicId: cloudinaryResult.public_id,
			ingredients: parsedIngredients,
			instructions: parsedInstructions,
			cookingTime,
			servings,
			difficulty,
			tags: parsedTags || [],
			category,
			author: req.user._id,
		});

		const populatedRecipe = await Recipe.findById(recipe._id).populate(
			"author",
			"username avatar"
		);

		res.status(201).json(populatedRecipe);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// @desc    Update recipe
// @route   PUT /api/recipes/:id
// @access  Private
export const updateRecipe = async (req, res) => {
	try {
		const recipe = await Recipe.findById(req.params.id);

		if (!recipe) {
			return res.status(404).json({ message: "Recipe not found" });
		}

		// Check if user is the recipe author
		if (recipe.author.toString() !== req.user._id.toString()) {
			return res
				.status(403)
				.json({ message: "Not authorized to update this recipe" });
		}

		const {
			title,
			description,
			ingredients,
			instructions,
			cookingTime,
			servings,
			difficulty,
			tags,
			category,
		} = req.body;

		// Update fields
		recipe.title = title || recipe.title;
		recipe.description = description || recipe.description;
		recipe.cookingTime = cookingTime || recipe.cookingTime;
		recipe.servings = servings || recipe.servings;
		recipe.difficulty = difficulty || recipe.difficulty;
		recipe.category = category || recipe.category;

		if (ingredients) {
			recipe.ingredients =
				typeof ingredients === "string"
					? JSON.parse(ingredients)
					: ingredients;
		}

		if (instructions) {
			recipe.instructions =
				typeof instructions === "string"
					? JSON.parse(instructions)
					: instructions;
		}

		if (tags) {
			recipe.tags = typeof tags === "string" ? JSON.parse(tags) : tags;
		}

		// If new image is uploaded, delete old image from Cloudinary and upload new one
		if (req.file) {
			// Delete old image from Cloudinary
			if (recipe.imagePublicId) {
				await cloudinary.uploader.destroy(recipe.imagePublicId);
			}

			// Upload new image
			const b64 = Buffer.from(req.file.buffer).toString("base64");
			const dataURI = `data:${req.file.mimetype};base64,${b64}`;

			const cloudinaryResult = await cloudinary.uploader.upload(dataURI, {
				folder: "recipes",
				resource_type: "auto",
			});

			recipe.image = cloudinaryResult.secure_url;
			recipe.imagePublicId = cloudinaryResult.public_id;
		}

		const updatedRecipe = await recipe.save();
		const populatedRecipe = await Recipe.findById(
			updatedRecipe._id
		).populate("author", "username avatar");

		res.json(populatedRecipe);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// @desc    Delete recipe
// @route   DELETE /api/recipes/:id
// @access  Private
export const deleteRecipe = async (req, res) => {
	try {
		const recipe = await Recipe.findById(req.params.id);

		if (!recipe) {
			return res.status(404).json({ message: "Recipe not found" });
		}

		// Check if user is the recipe author
		if (recipe.author.toString() !== req.user._id.toString()) {
			return res
				.status(403)
				.json({ message: "Not authorized to delete this recipe" });
		}

		// Delete image from Cloudinary
		if (recipe.imagePublicId) {
			await cloudinary.uploader.destroy(recipe.imagePublicId);
		}

		await Recipe.findByIdAndDelete(req.params.id);

		res.json({ message: "Recipe deleted successfully" });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// @desc    Like/Unlike recipe
// @route   PUT /api/recipes/:id/like
// @access  Private
export const toggleLikeRecipe = async (req, res) => {
	try {
		const recipe = await Recipe.findById(req.params.id);

		if (!recipe) {
			return res.status(404).json({ message: "Recipe not found" });
		}

		const isLiked = recipe.likes.includes(req.user._id);

		if (isLiked) {
			// Unlike
			recipe.likes = recipe.likes.filter(
				(userId) => userId.toString() !== req.user._id.toString()
			);
		} else {
			// Like
			recipe.likes.push(req.user._id);
		}

		await recipe.save();
		const populatedRecipe = await Recipe.findById(recipe._id).populate(
			"author",
			"username avatar"
		);

		res.json(populatedRecipe);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// @desc    Get user's recipes
// @route   GET /api/recipes/user/:userId
// @access  Public
export const getUserRecipes = async (req, res) => {
	try {
		const recipes = await Recipe.find({ author: req.params.userId })
			.populate("author", "username avatar")
			.sort({ createdAt: -1 });

		res.json(recipes);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};
