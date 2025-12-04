import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { User, Mail, Calendar, ChefHat } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { recipeAPI } from "../services/api";

const Profile = () => {
	const { user } = useAuth();
	const navigate = useNavigate();
	const [userRecipes, setUserRecipes] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (user) {
			fetchUserRecipes();
		}
	}, [user]);

	const fetchUserRecipes = async () => {
		try {
			const response = await recipeAPI.getUserRecipes(user._id);
			setUserRecipes(response.data);
		} catch (error) {
			console.error("Error fetching user recipes:", error);
		} finally {
			setLoading(false);
		}
	};

	const formatDate = (dateString) => {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
		});
	};

	const totalLikes = userRecipes.reduce(
		(acc, recipe) => acc + (recipe.likes?.length || 0),
		0
	);

	return (
		<div className="min-h-screen bg-background py-12">
			<div className="container mx-auto px-4 max-w-6xl">
				{/* Profile Header */}
				<Card className="mb-8 bg-card/50 backdrop-blur border-border/50">
					<CardHeader className="text-center pb-4">
						<div className="flex justify-center mb-6">
							<Avatar className="h-32 w-32 ring-4 ring-primary/20 shadow-lg">
								<AvatarImage src={user?.avatar} />
								<AvatarFallback className="text-4xl bg-primary/10 text-primary font-bold">
									{user?.username?.[0]?.toUpperCase()}
								</AvatarFallback>
							</Avatar>
						</div>
						<CardTitle className="text-4xl mb-2">
							{user?.username}
						</CardTitle>
						<CardDescription className="text-lg">
							{user?.email}
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
							{/* Stats Card 1 */}
							<Card className="bg-gradient-to-br from-primary/20 to-accent/20 border-primary/30">
								<CardContent className="p-6 text-center">
									<ChefHat className="h-12 w-12 mx-auto mb-3 text-primary" />
									<p className="text-3xl font-bold text-primary">
										{userRecipes.length}
									</p>
									<p className="text-muted-foreground mt-1">
										{userRecipes.length === 1
											? "Recipe"
											: "Recipes"}
									</p>
								</CardContent>
							</Card>

							{/* Stats Card 2 */}
							<Card className="bg-gradient-to-br from-accent/20 to-primary/20 border-accent/30">
								<CardContent className="p-6 text-center">
									<svg
										className="h-12 w-12 mx-auto mb-3 text-accent"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
										/>
									</svg>
									<p className="text-3xl font-bold text-accent">
										{totalLikes}
									</p>
									<p className="text-muted-foreground mt-1">
										Total Likes
									</p>
								</CardContent>
							</Card>

							{/* Stats Card 3 */}
							<Card className="bg-gradient-to-br from-primary/20 to-accent/20 border-primary/30">
								<CardContent className="p-6 text-center">
									<Calendar className="h-12 w-12 mx-auto mb-3 text-primary" />
									<p className="text-lg font-semibold text-primary">
										{user?.createdAt
											? formatDate(user.createdAt)
											: "N/A"}
									</p>
									<p className="text-muted-foreground mt-1">
										Member Since
									</p>
								</CardContent>
							</Card>
						</div>

						{/* Profile Info */}
						<div className="mt-8 space-y-4">
							<div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30">
								<User className="h-5 w-5 text-muted-foreground" />
								<div>
									<p className="text-sm text-muted-foreground">
										Username
									</p>
									<p className="font-medium">
										{user?.username}
									</p>
								</div>
							</div>

							<div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30">
								<Mail className="h-5 w-5 text-muted-foreground" />
								<div>
									<p className="text-sm text-muted-foreground">
										Email
									</p>
									<p className="font-medium">{user?.email}</p>
								</div>
							</div>
						</div>

						{/* Action Buttons */}
						<div className="flex gap-4 mt-8">
							<Button
								onClick={() => navigate("/my-recipes")}
								className="flex-1"
								size="lg"
							>
								View My Recipes
							</Button>
							<Button
								onClick={() => navigate("/add-recipe")}
								variant="outline"
								className="flex-1"
								size="lg"
							>
								Add New Recipe
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* Recent Recipes Preview */}
				{userRecipes.length > 0 && (
					<Card className="bg-card/50 backdrop-blur border-border/50">
						<CardHeader>
							<CardTitle className="text-2xl">
								Recent Recipes
							</CardTitle>
							<CardDescription>
								Your latest culinary creations
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
								{userRecipes.slice(0, 3).map((recipe) => (
									<Card
										key={recipe._id}
										className="cursor-pointer hover:shadow-lg transition-all duration-300 group border-border/50 hover:border-primary/50"
										onClick={() =>
											navigate(`/recipe/${recipe._id}`)
										}
									>
										<div className="aspect-video overflow-hidden rounded-t-lg">
											<img
												src={recipe.image}
												alt={recipe.title}
												className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
											/>
										</div>
										<CardContent className="p-4">
											<h3 className="font-semibold line-clamp-1 group-hover:text-primary transition-colors">
												{recipe.title}
											</h3>
											<div className="flex items-center gap-2 mt-2">
												<Badge
													variant="secondary"
													className="text-xs"
												>
													{recipe.category}
												</Badge>
												<span className="text-xs text-muted-foreground">
													{recipe.likes?.length || 0}{" "}
													likes
												</span>
											</div>
										</CardContent>
									</Card>
								))}
							</div>
							{userRecipes.length > 3 && (
								<Button
									onClick={() => navigate("/my-recipes")}
									variant="outline"
									className="w-full mt-4"
								>
									View All Recipes ({userRecipes.length})
								</Button>
							)}
						</CardContent>
					</Card>
				)}
			</div>
		</div>
	);
};

export default Profile;
