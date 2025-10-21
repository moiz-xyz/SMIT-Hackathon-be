// import User from "../models/User.js";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import Joi from "joi";

// const userSchema = Joi.object({
//   username: Joi.string().min(3).required(),
//   email: Joi.string().email().required(),
//   password: Joi.string().min(6).required()
// });

// export const registerUser = async (req, res) => {
//   try {
//     const { error } = userSchema.validate(req.body);
//     if (error) return res.status(400).json({ message: error.details[0].message });

//     const { name, email, password } = req.body;
//     const userExists = await User.findOne({ email });
//     if (userExists) return res.status(400).json({ message: "User already exists" });

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = await User.create({ name, email, password: hashedPassword });

//     res.status(201).json({ message: "User registered", user });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
//     res.json({ message: "Login successful", token });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };




// Correct And Complete Working Code


// import nodemailer from "nodemailer";
// import crypto from "crypto";
import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Joi from "joi";
import dotenv from "dotenv";
dotenv.config();

// Validation schemas
const registerSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone: Joi.string().allow('', null),
  dateOfBirth: Joi.date().allow('', null),
  gender: Joi.string().valid('male', 'female', 'other').allow('', null),
  bloodGroup: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-').allow('', null),
  avatarUrl: Joi.string().uri().allow('', null)
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const profileUpdateSchema = Joi.object({
  name: Joi.string().min(2),
  phone: Joi.string().allow('', null),
  dateOfBirth: Joi.date().allow('', null),
  gender: Joi.string().valid('male', 'female', 'other').allow('', null),
  bloodGroup: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-').allow('', null),
  avatarUrl: Joi.string().uri().allow('', null)
});

export const registerUser = async (req, res) => {
  try {
    // Validate input
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { name, email, password, ...profileData } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = await User.create({ 
      name, 
      email, 
      password: hashedPassword,
      ...profileData
    });

    // Generate JWT Token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    // Send response (password & verificationToken excluded by schema)
    res.status(201).json({
      message: "User registered successfully",
      token,
      user
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    // Validate input
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Generate JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    // Send response (password & verificationToken excluded by schema)
    res.json({
      message: "Login successful",
      token,
      user
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get current user's profile
// @route   GET /api/auth/profile
// @access  Private
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    // Validate input
    const { error } = profileUpdateSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const user = await User.findByIdAndUpdate(
      req.user.id, 
      { $set: req.body },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


















// import User from "../models/user.js";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import Joi from "joi";
// import dotenv from "dotenv";
// dotenv.config();

// // ✅ Validation schema (username ka use)
// const userSchema = Joi.object({
//   username: Joi.string().min(3).required(),
//   email: Joi.string().email().required(),
//   password: Joi.string().min(6).required()
// });
 
// export const registerUser = async (req, res) => {
//   try {
//     // ✅ Validate input
//     const { error } = userSchema.validate(req.body);
//     if (error) return res.status(400).json({ message: error.details[0].message });

//     const { username, email, password } = req.body;

//     // ✅ Check if user already exists
//     const userExists = await User.findOne({ email });
//     if (userExists) return res.status(400).json({ message: "User already exists" });

//     // ✅ Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // ✅ Create new user
//     const user = await User.create({ username, email, password: hashedPassword });

//     // ✅ Generate JWT Token
//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

//     // ✅ Send token with user info
//     res.status(201).json({
//       message: "User registered successfully",
//       token,
//       user: {
//         id: user._id,
//         username: user.username,
//         email: user.email
//       }
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };



// // USER LOGIN SECTION




// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // ✅ Find user by email
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     //  // ✅ Check if email is verified
//     // if (!user.isVerified) {
//     //   return res.status(403).json({ message: "Please verify your email first" });
//     // }

//     // ✅ Compare passwords
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     // ✅ Generate JWT
//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

//     res.json({ message: "Login successful", token });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
