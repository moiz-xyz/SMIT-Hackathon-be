import express from "express";
import { 
  createAiInsight, 
  getAiInsights, 
  getAiInsight,
  updateAiInsight 
} from "../controllers/aiInsightController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Base routes
router.route("/")
  .post(protect, createAiInsight)  // Generate new insight
  .get(protect, getAiInsights);    // Get all user's insights

// Single insight routes
router.route("/:id")
  .get(protect, getAiInsight)      // Get single insight
  .put(protect, updateAiInsight);  // Update insight suggestions

export default router;










// import express from "express";
// import { createAiInsight, getAiInsights } from "../controllers/aiInsightController.js";
// import { protect } from "../middleware/authMiddleware.js";

// const router = express.Router();

// router.post("/", protect, createAiInsight);
// router.get("/", protect, getAiInsights);

// export default router;
