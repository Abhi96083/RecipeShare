import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { recipeAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import {
	Clock,
	Users,
	Heart,
	Edit,
	Trash2,
	ChefHat,
	Loader2,
} from "lucide-react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../components/ui/dialog";

const RecipeDetails = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const { user, isAuthenticated } = useAuth();
	const [recipe, setRecipe] = useState(null);
	const [loading, setLoading] = useState(true);
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [isLiked, setIsLiked] = useState(false);

	useEffect(() => {
		fetchRecipe();
	}, [id]);

	useEffect(() => {
		if (recipe && user) {
			setIsLiked(recipe.likes?.includes(user._id));
		}
	}, [recipe, user]);

	const fetchRecipe = async () => {
		try {
			const response = await recipeAPI.getRecipeById(id);
			setRecipe(response.data);
		} catch (error) {
			console.error("Error fetching recipe:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleLike = async () => {
		if (!isAuthenticated) {
			navigate("/login");
			return;
		}

		try {
			const response = await recipeAPI.toggleLike(id);
			setRecipe(response.data);
		} catch (error) {
			console.error("Error toggling like:", error);
		}
	};

	const handleDelete = async () => {
		try {
			await recipeAPI.deleteRecipe(id);
			navigate("/");
		} catch (error) {
			console.error("Error deleting recipe:", error);
		}
	};

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-background">
				<Loader2 className="h-12 w-12 animate-spin text-primary" />
			</div>
		);
	}

	if (!recipe) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-background">
				<p className="text-2xl text-muted-foreground">
					Recipe not found
				</p>
			</div>
		);
	}

	const isAuthor = user?._id === recipe.author?._id;

	return (
		<div className="min-h-screen bg-background">
			{/* Hero Image */}
			<div className="h-[400px] w-full overflow-hidden relative">
				<img
					src={recipe.image}
					alt={recipe.title}
					className="w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
			</div>

			<div className="container mx-auto px-4 -mt-20 relative z-10">
				<div className="bg-card/95 backdrop-blur rounded-lg shadow-2xl p-8 border border-border/50">
					{/* Header */}
					<div className="flex justify-between items-start mb-6">
						<div className="flex-1">
							<div className="flex items-center gap-3 mb-4">
								<h1 className="text-4xl font-bold">
									{recipe.title}
								</h1>
								<Badge>{recipe.category}</Badge>
								<Badge variant="outline">
									{recipe.difficulty}
								</Badge>
							</div>
							<p className="text-lg text-muted-foreground mb-4">
								{recipe.description}
							</p>
							<div className="flex items-center gap-4">
								<Avatar>
									<AvatarImage src={recipe.author?.avatar} />
									<AvatarFallback>
										{recipe.author?.username?.[0]?.toUpperCase()}
									</AvatarFallback>
								</Avatar>
								<div>
									<p className="font-medium">
										{recipe.author?.username}
									</p>
									<p className="text-sm text-muted-foreground">
										{new Date(
											recipe.createdAt
										).toLocaleDateString()}
									</p>
								</div>
							</div>
						</div>

						<div className="flex gap-2">
							{isAuthor && (
								<>
									<Button
										variant="outline"
										size="icon"
										onClick={() =>
											navigate(
												`/edit-recipe/${recipe._id}`
											)
										}
									>
										<Edit className="h-4 w-4" />
									</Button>
									<Button
										variant="outline"
										size="icon"
										onClick={() =>
											setDeleteDialogOpen(true)
										}
									>
										<Trash2 className="h-4 w-4" />
									</Button>
								</>
							)}
							<Button
								variant={isLiked ? "default" : "outline"}
								onClick={handleLike}
								className="flex items-center gap-2"
							>
								<Heart
									className={`h-4 w-4 ${
										isLiked ? "fill-current" : ""
									}`}
								/>
								{recipe.likes?.length || 0}
							</Button>
						</div>
					</div>

					{/* Recipe Info */}
					<div className="grid grid-cols-3 gap-6 py-6 border-y border-border">
						<div className="flex items-center gap-3">
							<Clock className="h-6 w-6 text-primary" />
							<div>
								<p className="text-sm text-muted-foreground">
									Cooking Time
								</p>
								<p className="font-semibold">
									{recipe.cookingTime} minutes
								</p>
							</div>
						</div>
						<div className="flex items-center gap-3">
							<Users className="h-6 w-6 text-primary" />
							<div>
								<p className="text-sm text-muted-foreground">
									Servings
								</p>
								<p className="font-semibold">
									{recipe.servings} people
								</p>
							</div>
						</div>
						<div className="flex items-center gap-3">
							<ChefHat className="h-6 w-6 text-primary" />
							<div>
								<p className="text-sm text-muted-foreground">
									Difficulty
								</p>
								<p className="font-semibold">
									{recipe.difficulty}
								</p>
							</div>
						</div>
					</div>

					{/* Tags */}
					{recipe.tags && recipe.tags.length > 0 && (
						<div className="py-6">
							<div className="flex flex-wrap gap-2">
								{recipe.tags.map((tag, index) => (
									<Badge key={index} variant="secondary">
										{tag}
									</Badge>
								))}
							</div>
						</div>
					)}

					{/* Ingredients and Instructions */}
					<div className="grid md:grid-cols-2 gap-8 mt-8">
						{/* Ingredients */}
						<div>
							<h2 className="text-2xl font-bold mb-4">
								Ingredients
							</h2>
							<ul className="space-y-2">
								{recipe.ingredients.map((ingredient, index) => (
									<li
										key={index}
										className="flex items-start gap-2"
									>
										<span className="text-primary mt-1">
											•
										</span>
										<span>{ingredient}</span>
									</li>
								))}
							</ul>
						</div>

						{/* Instructions */}
						<div>
							<h2 className="text-2xl font-bold mb-4">
								Instructions
							</h2>
							<ol className="space-y-4">
								{recipe.instructions
									.sort((a, b) => a.step - b.step)
									.map((instruction) => (
										<li
											key={instruction.step}
											className="flex gap-3"
										>
											<span className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
												{instruction.step}
											</span>
											<p className="pt-1">
												{instruction.description}
											</p>
										</li>
									))}
							</ol>
						</div>
					</div>
				</div>
			</div>

			{/* Delete Confirmation Dialog */}
			<Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Delete Recipe</DialogTitle>
						<DialogDescription>
							Are you sure you want to delete this recipe? This
							action cannot be undone.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button
							variant="outline"
							onClick={() => setDeleteDialogOpen(false)}
						>
							Cancel
						</Button>
						<Button variant="destructive" onClick={handleDelete}>
							Delete
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
};

export default RecipeDetails;
