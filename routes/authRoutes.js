import express from "express";
import { 
  registerUser, 
  loginUser, 
  getCurrentUser,
  updateProfile 
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Auth routes
router.post("/register", registerUser);  // Create new account
router.post("/signup", registerUser);    // Alias for register
router.post("/login", loginUser);        // Login user

// Profile routes (protected)
router.route("/profile")
  .get(protect, getCurrentUser)    // Get current user profile
  .put(protect, updateProfile);    // Update user profile

// Future email verification route
// router.get("/verify/:token", verifyEmail);

export default router;









// import express from "express";
// import { registerUser, loginUser} from "../controllers/authController.js";
// import { protect } from "../middleware/authMiddleware.js";

// const router = express.Router();

// router.post("/signup", registerUser);
// // router.get("/verify/:token", verifyEmail);
// router.post("/login", loginUser);
// router.get("/profile", protect, (req, res) => {
//   res.json({ message: "Protected route", user: req.user });
// });

// export default router;