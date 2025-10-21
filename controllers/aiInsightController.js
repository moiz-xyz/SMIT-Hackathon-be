import AiInsight from "../models/AiInsight.js";
import File from "../models/file.js";
import { analyzeWithGemini } from "../utils/gemini.js";

// @desc    Generate AI insight for a medical report
// @route   POST /api/insights
// @access  Private
export const createAiInsight = async (req, res) => {
  try {
    const { reportId } = req.body;

    // Validate and get report
    const report = await File.findOne({ 
      _id: reportId,
      user: req.user._id 
    });
    
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    // Check if insight already exists for this report
    const existingInsight = await AiInsight.findOne({ reportId });
    if (existingInsight) {
      return res.status(400).json({ 
        message: "AI insight already exists for this report",
        insight: existingInsight
      });
    }

    // Generate AI insight
    const analysis = await analyzeWithGemini(report.cloudUrl);
    
    // Structure the insights
    const englishSummary = analysis.summary;
    const highlights = ["Report analyzed successfully"];
    const romanUrduSummary = ""; // To be implemented with translation

    // Create AI insight
    const aiInsight = await AiInsight.create({
      user: req.user._id,
      reportId,
      content: JSON.stringify(analysis), // Store raw AI response
      englishSummary,
      romanUrduSummary,
      highlights,
      suggestedQuestions: [],
      suggestions: {
        foodsToAvoid: [],
        foodsToEat: [],
        homeRemedies: []
      }
    });

    // Update report with insight reference
    await File.findByIdAndUpdate(reportId, { aiInsight: aiInsight._id });

    // Return populated insight
    const populatedInsight = await AiInsight.findById(aiInsight._id);

    res.status(201).json({
      message: "AI Insight generated successfully",
      insight: populatedInsight
    });
  } catch (error) {
    console.error("Error generating insight:", error);
    res.status(500).json({ 
      message: "Failed to generate AI insight", 
      error: error.message 
    });
  }
};

// @desc    Get all AI insights for a user
// @route   GET /api/insights
// @access  Private
export const getAiInsights = async (req, res) => {
  try {
    const insights = await AiInsight.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json(insights);
  } catch (error) {
    res.status(500).json({ 
      message: "Failed to fetch insights", 
      error: error.message 
    });
  }
};

// @desc    Get a single AI insight
// @route   GET /api/insights/:id
// @access  Private
export const getAiInsight = async (req, res) => {
  try {
    const insight = await AiInsight.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!insight) {
      return res.status(404).json({ message: "AI insight not found" });
    }

    res.json(insight);
  } catch (error) {
    res.status(500).json({ 
      message: "Failed to fetch insight", 
      error: error.message 
    });
  }
};

// @desc    Update AI insight details
// @route   PUT /api/insights/:id
// @access  Private
export const updateAiInsight = async (req, res) => {
  try {
    const allowedUpdates = [
      'suggestedQuestions',
      'suggestions'
    ];

    // Filter out non-allowed fields
    const updates = Object.keys(req.body)
      .filter(key => allowedUpdates.includes(key))
      .reduce((obj, key) => {
        obj[key] = req.body[key];
        return obj;
      }, {});

    const insight = await AiInsight.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: updates },
      { new: true }
    );

    if (!insight) {
      return res.status(404).json({ message: "AI insight not found" });
    }

    res.json(insight);
  } catch (error) {
    res.status(500).json({ 
      message: "Failed to update insight", 
      error: error.message 
    });
  }
};












// import AiInsight from "../models/AiInsight.js";
// import File from "../models/file.js";
// import { generateInsight } from "../utils/gemini.js";

// export const createAiInsight = async (req, res) => {
//   try {
//     const { reportId } = req.body;

//     const report = await File.findById(reportId);
//     if (!report) {
//       return res.status(404).json({ message: "Report not found" });
//     }

//     // Example: assume report.textContent already exists
//     const textData = report.textContent || "No text extracted.";

//     const insight = await generateInsight(textData);

//     const aiInsight = await AiInsight.create({
//       user: req.user._id,
//       reportId,
//       content: insight,
//     });

//     res.status(201).json({
//       message: "AI Insight generated successfully",
//       aiInsight,
//     });
//   } catch (error) {
//     console.error("Error generating insight:", error.message);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// export const getAiInsights = async (req, res) => {
//   try {
//     const insights = await AiInsight.find({ user: req.user._id }).sort({ createdAt: -1 });
//     res.status(200).json(insights);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch insights", error: error.message });
//   }
// };
