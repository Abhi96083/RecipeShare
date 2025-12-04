import { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext(null);

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
};

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const checkAuth = async () => {
			const token = localStorage.getItem("token");
			if (token) {
				try {
					const response = await authAPI.getMe();
					setUser(response.data);
				} catch (error) {
					localStorage.removeItem("token");
				}
			}
			setLoading(false);
		};

		checkAuth();
	}, []);

	const login = async (credentials) => {
		try {
			const response = await authAPI.login(credentials);
			const { token, ...userData } = response.data;
			localStorage.setItem("token", token);
			setUser(userData);
			return { success: true };
		} catch (error) {
			return {
				success: false,
				error: error.response?.data?.message || "Login failed",
			};
		}
	};

	const register = async (userData) => {
		try {
			const response = await authAPI.register(userData);
			const { token, ...user } = response.data;
			localStorage.setItem("token", token);
			setUser(user);
			return { success: true };
		} catch (error) {
			return {
				success: false,
				error: error.response?.data?.message || "Registration failed",
			};
		}
	};

	const logout = () => {
		localStorage.removeItem("token");
		setUser(null);
	};

	const value = {
		user,
		login,
		register,
		logout,
		loading,
		isAuthenticated: !!user,
	};

	return (
		<AuthContext.Provider value={value}>{children}</AuthContext.Provider>
	);
};
