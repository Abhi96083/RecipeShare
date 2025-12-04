import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../components/ui/card";
import { ChefHat } from "lucide-react";

const Login = () => {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const { login } = useAuth();
	const navigate = useNavigate();

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setLoading(true);

		const result = await login(formData);

		if (result.success) {
			navigate("/");
		} else {
			setError(result.error);
		}
		setLoading(false);
	};

	return (
		<div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
			<Card className="w-full max-w-md bg-card/80 backdrop-blur border-border/50 shadow-2xl">
				<CardHeader className="space-y-1">
					<div className="flex justify-center mb-4">
						<div className="p-4 bg-primary/10 rounded-full">
							<ChefHat className="h-12 w-12 text-primary" />
						</div>
					</div>
					<CardTitle className="text-3xl text-center font-bold">
						Welcome Back
					</CardTitle>
					<CardDescription className="text-center text-base">
						Login to share and discover amazing recipes
					</CardDescription>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSubmit} className="space-y-4">
						{error && (
							<div className="bg-destructive/10 text-destructive p-3 rounded-md text-sm border border-destructive/20">
								{error}
							</div>
						)}

						<div className="space-y-2">
							<Label htmlFor="email">Email</Label>
							<Input
								id="email"
								name="email"
								type="email"
								placeholder="john@example.com"
								value={formData.email}
								onChange={handleChange}
								required
								className="h-11 bg-background/50"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="password">Password</Label>
							<Input
								id="password"
								name="password"
								type="password"
								placeholder="••••••••"
								value={formData.password}
								onChange={handleChange}
								required
								className="h-11 bg-background/50"
							/>
						</div>

						<Button
							type="submit"
							className="w-full h-11 text-base"
							disabled={loading}
						>
							{loading ? "Logging in..." : "Login"}
						</Button>

						<p className="text-center text-sm text-muted-foreground">
							Don't have an account?{" "}
							<Link
								to="/register"
								className="text-primary hover:underline font-medium"
							>
								Register here
							</Link>
						</p>
					</form>
				</CardContent>
			</Card>
		</div>
	);
};

export default Login;
