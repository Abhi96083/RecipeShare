import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Clock, Users, Heart } from "lucide-react";

const RecipeCard = ({ recipe }) => {
	return (
		<Link to={`/recipe/${recipe._id}`}>
			<Card className="overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 h-full bg-card border-border/50 hover:border-primary/50 group">
				<div className="aspect-video overflow-hidden relative">
					<img
						src={recipe.image}
						alt={recipe.title}
						className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
				</div>
				<CardHeader>
					<div className="flex justify-between items-start gap-2">
						<h3 className="font-bold text-xl line-clamp-1 group-hover:text-primary transition-colors">
							{recipe.title}
						</h3>
						<Badge variant="secondary" className="shrink-0">
							{recipe.category}
						</Badge>
					</div>
					<p className="text-muted-foreground line-clamp-2 text-sm">
						{recipe.description}
					</p>
				</CardHeader>
				<CardContent>
					<div className="flex gap-4 text-sm text-muted-foreground">
						<div className="flex items-center gap-1">
							<Clock className="h-4 w-4 text-accent" />
							<span>{recipe.cookingTime} min</span>
						</div>
						<div className="flex items-center gap-1">
							<Users className="h-4 w-4 text-accent" />
							<span>{recipe.servings} servings</span>
						</div>
						<div className="flex items-center gap-1">
							<Heart className="h-4 w-4 text-accent" />
							<span>{recipe.likes?.length || 0}</span>
						</div>
					</div>
					{recipe.tags && recipe.tags.length > 0 && (
						<div className="flex flex-wrap gap-2 mt-3">
							{recipe.tags.slice(0, 3).map((tag, index) => (
								<Badge
									key={index}
									variant="outline"
									className="text-xs border-primary/30"
								>
									{tag}
								</Badge>
							))}
						</div>
					)}
				</CardContent>
				<CardFooter>
					<div className="flex items-center gap-2">
						<Avatar className="h-6 w-6 ring-2 ring-primary/20">
							<AvatarImage src={recipe.author?.avatar} />
							<AvatarFallback className="bg-primary/10 text-xs">
								{recipe.author?.username?.[0]?.toUpperCase()}
							</AvatarFallback>
						</Avatar>
						<span className="text-sm text-muted-foreground">
							{recipe.author?.username}
						</span>
					</div>
				</CardFooter>
			</Card>
		</Link>
	);
};

export default RecipeCard;
