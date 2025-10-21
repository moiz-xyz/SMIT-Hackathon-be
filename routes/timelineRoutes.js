import express from 'express';
import { getTimeline } from '../controllers/timelineController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get combined timeline of vitals and reports
router.get('/', protect, getTimeline);

// Query parameters supported:
// - GET /?type=Vitals|Report - Filter by item type
// - GET /?from=YYYY-MM-DD&to=YYYY-MM-DD - Filter by date range
// - GET /?sort=asc|desc - Sort by date (default: desc)
// - GET /?limit=10 - Limit number of items (default: 50)

// GET /api/timeline                    # Get all timeline items
// GET /api/timeline?type=Vitals        # Get only vital records
// GET /api/timeline?type=Report        # Get only reports
// GET /api/timeline?from=2025-10-01    # Get items since October 1st
// GET /api/timeline?limit=10&sort=desc # Get 10 most recent items

export default router;