import User from "../models/User.js";
import { generateToken } from "../middleware/auth.js";

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
	try {
		const { username, email, password } = req.body;

		// Check if user already exists
		const userExists = await User.findOne({
			$or: [{ email }, { username }],
		});

		if (userExists) {
			return res.status(400).json({ message: "User already exists" });
		}

		// Create user
		const user = await User.create({
			username,
			email,
			password,
		});

		if (user) {
			res.status(201).json({
				_id: user._id,
				username: user.username,
				email: user.email,
				avatar: user.avatar,
				token: generateToken(user._id),
			});
		} else {
			res.status(400).json({ message: "Invalid user data" });
		}
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
	try {
		const { email, password } = req.body;

		// Check for user email
		const user = await User.findOne({ email }).select("+password");

		if (user && (await user.comparePassword(password))) {
			res.json({
				_id: user._id,
				username: user.username,
				email: user.email,
				avatar: user.avatar,
				token: generateToken(user._id),
			});
		} else {
			res.status(401).json({ message: "Invalid email or password" });
		}
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
	try {
		const user = await User.findById(req.user._id);
		res.json(user);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};
