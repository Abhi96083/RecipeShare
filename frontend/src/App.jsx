import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RecipeDetails from "./pages/RecipeDetails";
import AddRecipe from "./pages/AddRecipe";
import EditRecipe from "./pages/EditRecipe";
import MyRecipes from "./pages/MyRecipes";
import Profile from "./pages/Profile";

function App() {
	return (
		<Router>
			<AuthProvider>
				<div className="min-h-screen bg-background">
					<Navbar />
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/login" element={<Login />} />
						<Route path="/register" element={<Register />} />
						<Route path="/recipe/:id" element={<RecipeDetails />} />
						<Route
							path="/add-recipe"
							element={
								<ProtectedRoute>
									<AddRecipe />
								</ProtectedRoute>
							}
						/>
						<Route
							path="/edit-recipe/:id"
							element={
								<ProtectedRoute>
									<EditRecipe />
								</ProtectedRoute>
							}
						/>
						<Route
							path="/my-recipes"
							element={
								<ProtectedRoute>
									<MyRecipes />
								</ProtectedRoute>
							}
						/>
						<Route
							path="/profile"
							element={
								<ProtectedRoute>
									<Profile />
								</ProtectedRoute>
							}
						/>
					</Routes>
				</div>
			</AuthProvider>
		</Router>
	);
}

export default App;
