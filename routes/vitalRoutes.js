import express from "express";
import { addVital, getVitals } from "../controllers/vitalController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Base routes for vitals
router.route("/")
  .post(protect, addVital)   // Add new vital signs record
  .get(protect, getVitals);  // Get all vital records for user

// Query parameters supported:
// - GET /?type=bloodPressure|bloodSugar|weight - Filter by vital type
// - GET /?from=YYYY-MM-DD&to=YYYY-MM-DD - Filter by date range
// - GET /?sort=asc|desc - Sort by date
// - GET /?limit=10 - Limit number of records


// GET /api/vitals                    # Get all vitals (default: latest 50)
// GET /api/vitals?type=bloodPressure # Get only blood pressure records
// GET /api/vitals?from=2025-10-01    # Get records since October 1st
// GET /api/vitals?sort=asc&limit=10  # Get oldest 10 records
// POST /api/vitals                   # Add new vital record

export default router;











// import express from "express";
// import { addVital, getVitals } from "../controllers/vitalController.js";
// import { protect } from "../middleware/authMiddleware.js";

// const router = express.Router();

// // ➕ Add New Vital Record
// router.post("/", protect, addVital);

// // 📋 Get All Vitals for a User
// router.get("/", protect, getVitals);

// export default router;
