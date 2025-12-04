import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
	baseURL: API_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

// Add token to requests
api.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem("token");
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

// Auth API
export const authAPI = {
	register: (userData) => api.post("/auth/register", userData),
	login: (credentials) => api.post("/auth/login", credentials),
	getMe: () => api.get("/auth/me"),
};

// Recipe API
export const recipeAPI = {
	getAllRecipes: (params) => api.get("/recipes", { params }),
	getRecipeById: (id) => api.get(`/recipes/${id}`),
	getUserRecipes: (userId) => api.get(`/recipes/user/${userId}`),
	createRecipe: (formData) => {
		return api.post("/recipes", formData, {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		});
	},
	updateRecipe: (id, formData) => {
		return api.put(`/recipes/${id}`, formData, {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		});
	},
	deleteRecipe: (id) => api.delete(`/recipes/${id}`),
	toggleLike: (id) => api.put(`/recipes/${id}/like`),
};

export default api;
