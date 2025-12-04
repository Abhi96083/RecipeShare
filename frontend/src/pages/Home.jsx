import { useState, useEffect } from "react";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import { recipeAPI } from "../services/api";
import { Loader2 } from "lucide-react";

const Home = () => {
	const [recipes, setRecipes] = useState([]);
	const [loading, setLoading] = useState(true);
	const [filters, setFilters] = useState({});

	useEffect(() => {
		fetchRecipes();
	}, [filters]);

	const fetchRecipes = async () => {
		setLoading(true);
		try {
			const response = await recipeAPI.getAllRecipes(filters);
			setRecipes(response.data);
		} catch (error) {
			console.error("Error fetching recipes:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSearch = (searchFilters) => {
		setFilters(searchFilters);
	};

	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<div className="bg-gradient-to-br from-primary via-accent to-primary/80 text-primary-foreground py-20 relative overflow-hidden">
				<div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
				<div className="container mx-auto px-4 relative z-10">
					<h1 className="text-6xl font-bold text-center mb-4 drop-shadow-lg">
						Discover Amazing Recipes
					</h1>
					<p className="text-2xl text-center text-primary-foreground/90">
						Share your culinary creations with the world
					</p>
				</div>
			</div>

			{/* Search Section */}
			<div className="container mx-auto px-4 -mt-10 relative z-20">
				<SearchBar onSearch={handleSearch} />
			</div>

			{/* Recipes Grid */}
			<div className="container mx-auto px-4 py-12">
				{loading ? (
					<div className="flex justify-center items-center py-20">
						<Loader2 className="h-12 w-12 animate-spin text-primary" />
					</div>
				) : recipes.length === 0 ? (
					<div className="text-center py-20">
						<p className="text-2xl text-muted-foreground">
							No recipes found
						</p>
						<p className="text-muted-foreground mt-2">
							Try adjusting your search filters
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

export default Home;
