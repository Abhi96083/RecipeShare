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

const Register = () => {
	const [formData, setFormData] = useState({
		username: "",
		email: "",
		password: "",
		confirmPassword: "",
	});
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const { register } = useAuth();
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

		if (formData.password !== formData.confirmPassword) {
			setError("Passwords do not match");
			return;
		}

		if (formData.password.length < 6) {
			setError("Password must be at least 6 characters");
			return;
		}

		setLoading(true);

		const result = await register({
			username: formData.username,
			email: formData.email,
			password: formData.password,
		});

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
						Create an Account
					</CardTitle>
					<CardDescription className="text-center text-base">
						Join our community of food lovers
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
							<Label htmlFor="username">Username</Label>
							<Input
								id="username"
								name="username"
								type="text"
								placeholder="johndoe"
								value={formData.username}
								onChange={handleChange}
								required
								minLength={3}
								className="h-11 bg-background/50"
							/>
						</div>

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
								minLength={6}
								className="h-11 bg-background/50"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="confirmPassword">
								Confirm Password
							</Label>
							<Input
								id="confirmPassword"
								name="confirmPassword"
								type="password"
								placeholder="••••••••"
								value={formData.confirmPassword}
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
							{loading ? "Creating account..." : "Register"}
						</Button>

						<p className="text-center text-sm text-muted-foreground">
							Already have an account?{" "}
							<Link
								to="/login"
								className="text-primary hover:underline font-medium"
							>
								Login here
							</Link>
						</p>
					</form>
				</CardContent>
			</Card>
		</div>
	);
};

export default Register;
