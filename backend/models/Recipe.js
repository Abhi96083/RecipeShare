import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: [true, "Recipe title is required"],
			trim: true,
		},
		description: {
			type: String,
			required: [true, "Description is required"],
			trim: true,
		},
		image: {
			type: String,
			required: [true, "Image is required"],
		},
		imagePublicId: {
			type: String, // For Cloudinary image deletion
		},
		ingredients: [
			{
				type: String,
				required: true,
			},
		],
		instructions: [
			{
				step: {
					type: Number,
					required: true,
				},
				description: {
					type: String,
					required: true,
				},
			},
		],
		cookingTime: {
			type: Number, // in minutes
			required: [true, "Cooking time is required"],
		},
		servings: {
			type: Number,
			required: [true, "Number of servings is required"],
		},
		difficulty: {
			type: String,
			enum: ["Easy", "Medium", "Hard"],
			default: "Medium",
		},
		tags: [
			{
				type: String,
			},
		],
		category: {
			type: String,
			enum: [
				"Breakfast",
				"Lunch",
				"Dinner",
				"Dessert",
				"Snack",
				"Beverage",
			],
			required: true,
		},
		author: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		likes: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "User",
			},
		],
	},
	{
		timestamps: true,
	}
);

// Index for search functionality
recipeSchema.index({ title: "text", description: "text", tags: "text" });

const Recipe = mongoose.model("Recipe", recipeSchema);

export default Recipe;
