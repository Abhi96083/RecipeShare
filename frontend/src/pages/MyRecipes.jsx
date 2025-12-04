import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { recipeAPI } from "../services/api";
import RecipeCard from "../components/RecipeCard";
import { Loader2 } from "lucide-react";

const MyRecipes = () => {
	const { user } = useAuth();
	const [recipes, setRecipes] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (user) {
			fetchUserRecipes();
		}
	}, [user]);

	const fetchUserRecipes = async () => {
		try {
			const response = await recipeAPI.getUserRecipes(user._id);
			setRecipes(response.data);
		} catch (error) {
			console.error("Error fetching user recipes:", error);
		} finally {
			setLoading(false);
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
		<div className="min-h-screen bg-background">
			<div className="bg-gradient-to-br from-primary via-accent to-primary/80 text-white py-16 relative overflow-hidden">
				<div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:40px_40px]" />
				<div className="container mx-auto px-4 relative z-10">
					<h1 className="text-5xl font-bold text-center">
						My Recipes
					</h1>
					<p className="text-xl text-center text-white/90 mt-3">
						{recipes.length}{" "}
						{recipes.length === 1 ? "recipe" : "recipes"}
					</p>
				</div>
			</div>

			<div className="container mx-auto px-4 py-12">
				{recipes.length === 0 ? (
					<div className="text-center py-20">
						<p className="text-2xl text-muted-foreground">
							You haven't created any recipes yet
						</p>
						<p className="text-muted-foreground mt-2">
							Start sharing your culinary creations!
						</p>
					</div>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
						{recipes.map((recipe) => (
							<RecipeCard key={recipe._id} recipe={recipe} />
						))}
					</div>
				)}
			</div>
		</div>
	);
};

export default MyRecipes;
