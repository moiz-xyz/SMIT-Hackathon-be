import Vital from "../models/vital.js";
import File from "../models/file.js";

// @desc    Get user's timeline items (vitals and reports)
// @route   GET /api/timeline
// @access  Private
export const getTimeline = async (req, res) => {
  try {
    const { 
      from, 
      to, 
      type, 
      sort = 'desc', 
      limit = 50 
    } = req.query;

    // Build date filter
    const dateFilter = {};
    if (from || to) {
      if (from) dateFilter.$gte = new Date(from);
      if (to) dateFilter.$lte = new Date(to);
    }

    // Get vitals with date filter
    const vitalsQuery = { user: req.user._id };
    if (Object.keys(dateFilter).length > 0) {
      vitalsQuery.date = dateFilter;
    }
    if (type === 'Vitals') {
      vitalsQuery.type = 'Vitals';
    }

    const vitals = type !== 'Report' ? await Vital.find(vitalsQuery)
      .lean()
      .exec() : [];

    // Get reports with date filter
    const reportsQuery = { user: req.user._id };
    if (Object.keys(dateFilter).length > 0) {
      reportsQuery.dateOfReport = dateFilter;
    }
    if (type === 'Report') {
      reportsQuery.type = 'Report';
    }

    const reports = type !== 'Vitals' ? await File.find(reportsQuery)
      .populate('aiInsight')
      .lean()
      .exec() : [];

    // Combine and sort timeline items
    const timeline = [...vitals, ...reports].sort((a, b) => {
      const dateA = a.date || a.dateOfReport || a.uploadedAt;
      const dateB = b.date || b.dateOfReport || b.uploadedAt;
      return sort === 'asc' 
        ? dateA.getTime() - dateB.getTime()
        : dateB.getTime() - dateA.getTime();
    });

    // Apply limit after sorting
    const limitedTimeline = limit ? timeline.slice(0, parseInt(limit)) : timeline;

    res.json(limitedTimeline);
  } catch (error) {
    console.error("Timeline Error:", error);
    res.status(500).json({ 
      message: "Failed to fetch timeline", 
      error: error.message 
    });
  }
};