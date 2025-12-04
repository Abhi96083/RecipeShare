import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ChefHat, LogOut, Plus, User } from "lucide-react";

const Navbar = () => {
	const { user, logout, isAuthenticated } = useAuth();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate("/");
	};//hirerfergrfbbefb

	return (
		<nav className="border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 sticky top-0 z-50 shadow-lg">
			<div className="container mx-auto px-4 py-3">
				<div className="flex justify-between items-center">
					<Link
						to="/"
						className="flex items-center gap-2 text-2xl font-bold text-primary hover:text-primary/80 transition-colors"
					>
						<ChefHat className="h-8 w-8" />
						<span>RecipeShare</span>
					</Link>

					<div className="flex items-center gap-4">
						{isAuthenticated ? (
							<>
								<Button asChild variant="default">
									<Link
										to="/add-recipe"
										className="flex items-center gap-2"
									>
										<Plus className="h-4 w-4" />
										Add Recipe
									</Link>
								</Button>
								<Button asChild variant="outline">
									<Link
										to={`/my-recipes`}
										className="flex items-center gap-2"
									>
										<User className="h-4 w-4" />
										My Recipes
									</Link>
								</Button>
								<Button asChild variant="ghost">
									<Link
										to="/profile"
										className="flex items-center gap-2"
									>
										<Avatar className="h-8 w-8 ring-2 ring-primary/20">
											<AvatarImage src={user?.avatar} />
											<AvatarFallback className="bg-primary/10 text-primary font-semibold">
												{user?.username?.[0]?.toUpperCase()}
											</AvatarFallback>
										</Avatar>
										<span className="font-medium">
											{user?.username}
										</span>
									</Link>
								</Button>
								<Button
									onClick={handleLogout}
									variant="ghost"
									size="icon"
								>
									<LogOut className="h-4 w-4" />
								</Button>
							</>
						) : (
							<>
								<Button asChild variant="ghost">
									<Link to="/login">Login</Link>
								</Button>
								<Button asChild>
									<Link to="/register">Register</Link>
								</Button>
							</>
						)}
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
