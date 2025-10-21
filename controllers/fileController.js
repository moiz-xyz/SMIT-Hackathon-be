import cloudinary from "../utils/cloudinary.js";
import File from "../models/file.js";

// @desc    Upload a medical report
// @route   POST /api/files/upload
// @access  Private
export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Validate file type
    const allowedFileTypes = ['Blood Test', 'X-Ray', 'Ultrasound', 'Prescription', 'Other'];
    const fileType = req.body.fileType || 'Other';
    if (!allowedFileTypes.includes(fileType)) {
      return res.status(400).json({ message: "Invalid file type" });
    }

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "HealthMate_Reports",
      resource_type: "auto",
    });

    // Save file data in MongoDB
    const file = await File.create({
      user: req.user._id,
      originalName: req.file.originalname,
      fileType: fileType,
      cloudUrl: result.secure_url,
      cloudPublicId: result.public_id,
      dateOfReport: req.body.dateOfReport || new Date(),
      uploadedAt: new Date(),
      type: 'Report'
    });

    // Populate aiInsight if it exists
    await file.populate('aiInsight');

    res.status(201).json({
      message: "File uploaded successfully",
      file,
    });
  } catch (error) {
    console.error("File Upload Error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get user's reports
// @route   GET /api/files
// @access  Private
export const getUserFiles = async (req, res) => {
  try {
    const files = await File.find({ user: req.user._id })
      .sort({ dateOfReport: -1, uploadedAt: -1 });

    res.json(files);
  } catch (error) {
    console.error("Get Files Error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get a single report
// @route   GET /api/files/:id
// @access  Private
export const getFile = async (req, res) => {
  try {
    const file = await File.findOne({ 
      _id: req.params.id,
      user: req.user._id 
    });

    if (!file) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json(file);
  } catch (error) {
    console.error("Get File Error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Delete a report
// @route   DELETE /api/files/:id
// @access  Private
export const deleteFile = async (req, res) => {
  try {
    const file = await File.findOne({ 
      _id: req.params.id,
      user: req.user._id 
    });

    if (!file) {
      return res.status(404).json({ message: "Report not found" });
    }

    // Delete from Cloudinary
    if (file.cloudPublicId) {
      await cloudinary.uploader.destroy(file.cloudPublicId);
    }

    // Delete from MongoDB
    await file.deleteOne();

    res.json({ message: "Report deleted successfully" });
  } catch (error) {
    console.error("Delete File Error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};








// import cloudinary from "../utils/cloudinary.js";
// import File from "../models/file.js";

// export const uploadFile = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No file uploaded" });
//     }

//     // Upload to Cloudinary
//     const result = await cloudinary.uploader.upload(req.file.path, {
//       folder: "HealthMate_Reports",
//       resource_type: "auto",
//     });

//     // Save file data in MongoDB
//     const file = await File.create({
//       user: req.user._id,
//       url: result.secure_url,
//       public_id: result.public_id,
//       fileType: req.file.mimetype,
//       uploadedAt: new Date(),
//     });

//     res.status(200).json({
//       message: "File uploaded successfully",
//       file,
//     });
//   } catch (error) {
//     console.error("Cloudinary Upload Error:", error.message);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };
