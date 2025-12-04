import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { recipeAPI } from "../services/api";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../components/ui/select";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "../components/ui/card";
import { X, Plus, Upload, Loader2 } from "lucide-react";

const EditRecipe = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [loading, setLoading] = useState(true);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	const [imagePreview, setImagePreview] = useState(null);
	const [formData, setFormData] = useState({
		title: "",
		description: "",
		category: "",
		difficulty: "",
		cookingTime: "",
		servings: "",
		image: null,
		ingredients: [""],
		instructions: [{ step: 1, description: "" }],
		tags: [""],
	});

	useEffect(() => {
		fetchRecipe();
	}, [id]);

	const fetchRecipe = async () => {
		try {
			const response = await recipeAPI.getRecipeById(id);
			const recipe = response.data;

			setFormData({
				title: recipe.title,
				description: recipe.description,
				category: recipe.category,
				difficulty: recipe.difficulty,
				cookingTime: recipe.cookingTime.toString(),
				servings: recipe.servings.toString(),
				image: null,
				ingredients: recipe.ingredients,
				instructions: recipe.instructions,
				tags: recipe.tags.length > 0 ? recipe.tags : [""],
			});
			setImagePreview(recipe.image);
		} catch (error) {
			setError("Failed to fetch recipe");
		} finally {
			setLoading(false);
		}
	};

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			setFormData({ ...formData, image: file });
			setImagePreview(URL.createObjectURL(file));
		}
	};

	const handleIngredientChange = (index, value) => {
		const newIngredients = [...formData.ingredients];
		newIngredients[index] = value;
		setFormData({ ...formData, ingredients: newIngredients });
	};

	const addIngredient = () => {
		setFormData({
			...formData,
			ingredients: [...formData.ingredients, ""],
		});
	};

	const removeIngredient = (index) => {
		const newIngredients = formData.ingredients.filter(
			(_, i) => i !== index
		);
		setFormData({ ...formData, ingredients: newIngredients });
	};

	const handleInstructionChange = (index, value) => {
		const newInstructions = [...formData.instructions];
		newInstructions[index].description = value;
		setFormData({ ...formData, instructions: newInstructions });
	};

	const addInstruction = () => {
		setFormData({
			...formData,
			instructions: [
				...formData.instructions,
				{ step: formData.instructions.length + 1, description: "" },
			],
		});
	};

	const removeInstruction = (index) => {
		const newInstructions = formData.instructions
			.filter((_, i) => i !== index)
			.map((inst, i) => ({ ...inst, step: i + 1 }));
		setFormData({ ...formData, instructions: newInstructions });
	};

	const handleTagChange = (index, value) => {
		const newTags = [...formData.tags];
		newTags[index] = value;
		setFormData({ ...formData, tags: newTags });
	};

	const addTag = () => {
		setFormData({
			...formData,
			tags: [...formData.tags, ""],
		});
	};

	const removeTag = (index) => {
		const newTags = formData.tags.filter((_, i) => i !== index);
		setFormData({ ...formData, tags: newTags });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setSubmitting(true);

		try {
			const data = new FormData();
			data.append("title", formData.title);
			data.append("description", formData.description);
			data.append("category", formData.category);
			data.append("difficulty", formData.difficulty);
			data.append("cookingTime", formData.cookingTime);
			data.append("servings", formData.servings);

			if (formData.image) {
				data.append("image", formData.image);
			}

			const cleanedIngredients = formData.ingredients.filter(
				(i) => i.trim() !== ""
			);
			const cleanedTags = formData.tags.filter((t) => t.trim() !== "");
			const cleanedInstructions = formData.instructions.filter(
				(i) => i.description.trim() !== ""
			);

			data.append("ingredients", JSON.stringify(cleanedIngredients));
			data.append("instructions", JSON.stringify(cleanedInstructions));
			data.append("tags", JSON.stringify(cleanedTags));

			await recipeAPI.updateRecipe(id, data);
			navigate(`/recipe/${id}`);
		} catch (error) {
			setError(
				error.response?.data?.message || "Failed to update recipe"
			);
		} finally {
			setSubmitting(false);
		}
	};

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-background">
				<Loader2 className="h-12 w-12 animate-spin text-primary" />
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-background py-8">
			<div className="container mx-auto px-4 max-w-4xl">
				<Card className="bg-card/80 backdrop-blur border-border/50 shadow-2xl">
					<CardHeader>
						<CardTitle className="text-3xl">Edit Recipe</CardTitle>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-6">
							{error && (
								<div className="bg-destructive/10 text-destructive p-3 rounded-md border border-destructive/20">
									{error}
								</div>
							)}

							<div className="space-y-4">
								<div>
									<Label htmlFor="title">
										Recipe Title *
									</Label>
									<Input
										id="title"
										name="title"
										value={formData.title}
										onChange={handleChange}
										required
										className="h-11 bg-background/50"
									/>
								</div>

								<div>
									<Label htmlFor="description">
										Description *
									</Label>
									<Textarea
										id="description"
										name="description"
										value={formData.description}
										onChange={handleChange}
										rows={3}
										required
										className="bg-background/50"
									/>
								</div>

								<div className="grid md:grid-cols-2 gap-4">
									<div>
										<Label htmlFor="category">
											Category *
										</Label>
										<Select
											value={formData.category}
											onValueChange={(value) =>
												setFormData({
													...formData,
													category: value,
												})
											}
										>
											<SelectTrigger>
												<SelectValue placeholder="Select category" />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="Breakfast">
													Breakfast
												</SelectItem>
												<SelectItem value="Lunch">
													Lunch
												</SelectItem>
												<SelectItem value="Dinner">
													Dinner
												</SelectItem>
												<SelectItem value="Dessert">
													Dessert
												</SelectItem>
												<SelectItem value="Snack">
													Snack
												</SelectItem>
												<SelectItem value="Beverage">
													Beverage
												</SelectItem>
											</SelectContent>
										</Select>
									</div>

									<div>
										<Label htmlFor="difficulty">
											Difficulty *
										</Label>
										<Select
											value={formData.difficulty}
											onValueChange={(value) =>
												setFormData({
													...formData,
													difficulty: value,
												})
											}
										>
											<SelectTrigger>
												<SelectValue placeholder="Select difficulty" />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="Easy">
													Easy
												</SelectItem>
												<SelectItem value="Medium">
													Medium
												</SelectItem>
												<SelectItem value="Hard">
													Hard
												</SelectItem>
											</SelectContent>
										</Select>
									</div>
								</div>

								<div className="grid md:grid-cols-2 gap-4">
									<div>
										<Label htmlFor="cookingTime">
											Cooking Time (minutes) *
										</Label>
										<Input
											id="cookingTime"
											name="cookingTime"
											type="number"
											min="1"
											value={formData.cookingTime}
											onChange={handleChange}
											required
											className="h-11 bg-background/50"
										/>
									</div>

									<div>
										<Label htmlFor="servings">
											Servings *
										</Label>
										<Input
											id="servings"
											name="servings"
											type="number"
											min="1"
											value={formData.servings}
											onChange={handleChange}
											required
											className="h-11 bg-background/50"
										/>
									</div>
								</div>

								<div>
									<Label htmlFor="image">
										Recipe Image (leave empty to keep
										current)
									</Label>
									<div className="mt-2">
										<label
											htmlFor="image"
											className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-lg cursor-pointer bg-background/30 hover:bg-background/50 transition-colors"
										>
											{imagePreview ? (
												<img
													src={imagePreview}
													alt="Preview"
													className="w-full h-full object-cover rounded-lg"
												/>
											) : (
												<div className="flex flex-col items-center justify-center pt-5 pb-6">
													<Upload className="w-12 h-12 mb-3 text-muted-foreground" />
													<p className="mb-2 text-sm text-muted-foreground">
														<span className="font-semibold">
															Click to upload
														</span>{" "}
														new image
													</p>
												</div>
											)}
										</label>
										<input
											id="image"
											type="file"
											className="hidden"
											accept="image/*"
											onChange={handleImageChange}
										/>
									</div>
								</div>
							</div>

							<div>
								<div className="flex justify-between items-center mb-2">
									<Label>Ingredients *</Label>
									<Button
										type="button"
										size="sm"
										onClick={addIngredient}
									>
										<Plus className="h-4 w-4 mr-1" /> Add
									</Button>
								</div>
								<div className="space-y-2">
									{formData.ingredients.map(
										(ingredient, index) => (
											<div
												key={index}
												className="flex gap-2"
											>
												<Input
													value={ingredient}
													onChange={(e) =>
														handleIngredientChange(
															index,
															e.target.value
														)
													}
													placeholder="e.g., 2 cups flour"
													className="h-11 bg-background/50"
												/>
												{formData.ingredients.length >
													1 && (
													<Button
														type="button"
														variant="outline"
														size="icon"
														onClick={() =>
															removeIngredient(
																index
															)
														}
													>
														<X className="h-4 w-4" />
													</Button>
												)}
											</div>
										)
									)}
								</div>
							</div>

							<div>
								<div className="flex justify-between items-center mb-2">
									<Label>Instructions *</Label>
									<Button
										type="button"
										size="sm"
										onClick={addInstruction}
									>
										<Plus className="h-4 w-4 mr-1" /> Add
										Step
									</Button>
								</div>
								<div className="space-y-3">
									{formData.instructions.map(
										(instruction, index) => (
											<div
												key={index}
												className="flex gap-2"
											>
												<div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mt-1">
													{instruction.step}
												</div>
												<Textarea
													value={
														instruction.description
													}
													onChange={(e) =>
														handleInstructionChange(
															index,
															e.target.value
														)
													}
													placeholder="Describe this step..."
													rows={2}
													className="flex-1 bg-background/50"
												/>
												{formData.instructions.length >
													1 && (
													<Button
														type="button"
														variant="outline"
														size="icon"
														onClick={() =>
															removeInstruction(
																index
															)
														}
													>
														<X className="h-4 w-4" />
													</Button>
												)}
											</div>
										)
									)}
								</div>
							</div>

							<div>
								<div className="flex justify-between items-center mb-2">
									<Label>Tags (Optional)</Label>
									<Button
										type="button"
										size="sm"
										onClick={addTag}
									>
										<Plus className="h-4 w-4 mr-1" /> Add
										Tag
									</Button>
								</div>
								<div className="space-y-2">
									{formData.tags.map((tag, index) => (
										<div key={index} className="flex gap-2">
											<Input
												value={tag}
												onChange={(e) =>
													handleTagChange(
														index,
														e.target.value
													)
												}
												placeholder="e.g., vegetarian, quick, easy"
												className="h-11 bg-background/50"
											/>
											{formData.tags.length > 1 && (
												<Button
													type="button"
													variant="outline"
													size="icon"
													onClick={() =>
														removeTag(index)
													}
												>
													<X className="h-4 w-4" />
												</Button>
											)}
										</div>
									))}
								</div>
							</div>

							<div className="flex gap-4 pt-4">
								<Button
									type="submit"
									disabled={submitting}
									className="flex-1 h-11 text-base"
								>
									{submitting
										? "Updating..."
										: "Update Recipe"}
								</Button>
								<Button
									type="button"
									variant="outline"
									onClick={() => navigate(`/recipe/${id}`)}
									className="h-11"
								>
									Cancel
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default EditRecipe;
