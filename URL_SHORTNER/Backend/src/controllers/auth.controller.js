import User from '../models/user.model.js';
import { registerUser, loginUser } from '../services/User.service.js';
import { validationResult } from 'express-validator';
import { cookieOptions } from '../config/config.js';
import { signedToken } from '../utils/helper.js';

export const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const loggedInUser = await loginUser(email, password);
    if (loggedInUser) {
      const token = signedToken(loggedInUser._id);
      res.cookie('token', token, cookieOptions);
      const userWithoutPassword = { ...loggedInUser.toObject(), password: undefined };
      return res.status(200).json({ user: userWithoutPassword, message: "Login successful" });
    } else {
      return res.status(400).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    console.error('Error logging in:', error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const register = async (req, res) => {
  const { firstname, lastname, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists!" });
    }

    const registeredUser = await registerUser(firstname, lastname, email, password);

    if (registeredUser) {
      const token = signedToken(registeredUser._id);
      res.cookie('token', token, cookieOptions);
      return res.status(201).json({ message: "User registered successfully!" });
    }

    return res.status(500).json({ message: "Error registering user" });
  } catch (error) {
    console.error('Error registering user:', error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
