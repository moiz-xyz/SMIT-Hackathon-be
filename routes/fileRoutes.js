import express from "express";
import multer from "multer";
import { 
  uploadFile,
  getUserFiles,
  getFile,
  deleteFile 
} from "../controllers/fileController.js";
import { protect } from '../middleware/authMiddleware.js';

// Configure multer
const storage = multer.diskStorage({
  filename: (req, file, cb) => {
    // Create unique filename
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}-${file.originalname}`);
  }
});

const fileFilter = (req, file, cb) => {
  // Accept images and PDFs
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf'
  ];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only images and PDFs are allowed.'), false);
  }
};

const upload = multer({ 
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  }
});

const router = express.Router();

// Report routes
router.route("/")
  .post(protect, upload.single("file"), uploadFile)  // Upload new report
  .get(protect, getUserFiles);                       // Get all user's reports

// Single report routes
router.route("/:id")
  .get(protect, getFile)       // Get single report
  .delete(protect, deleteFile); // Delete report

// Error handler for multer
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        message: 'File is too large. Maximum size is 5MB.'
      });
    }
    return res.status(400).json({
      message: 'File upload error.',
      error: error.message
    });
  }
  next(error);
});

export default router;






















// import express from "express";
// import multer from "multer";
// import streamifier from "streamifier";
// import cloudinary from "../utils/cloudinary.js";
// import { analyzeWithGemini } from "../utils/gemini.js";
// import File from "../models/file.js";
// import AiInsight from "../models/AiInsight.js";
// // import authMiddleware from "../middleware/authMiddleware.js";
// import { protect } from '../middleware/authMiddleware.js';


// const router = express.Router();
// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// // Upload Route
// // router.post("/upload", protect, upload.single("file"), async (req, res) => {
// router.post("/upload", protect, upload.single("file"), async (req, res) => {
//   try {
//     const buffer = req.file.buffer;

//     // Cloudinary Upload Stream
//     const result = await new Promise((resolve, reject) => {
//       const stream = cloudinary.uploader.upload_stream(
//         { folder: "healthmate" },
//         (error, result) => {
//           if (result) resolve(result);
//           else reject(error);
//         }
//       );
//       streamifier.createReadStream(buffer).pipe(stream);
//     });

//     // Save File Info in MongoDB
//     const fileDoc = await File.create({
//       user: req.user.id,
//       originalName: req.file.originalname,
//       fileType: req.file.mimetype,
//       cloudUrl: result.secure_url,
//       cloudPublicId: result.public_id,
//       dateOfReport: req.body.dateOfReport ? new Date(req.body.dateOfReport) : new Date(),
//     });

//     // Analyze File with Gemini
//     const aiResult = await analyzeWithGemini(result.secure_url);

//     // Save AI Insight
//     const aiDoc = await AiInsight.create({
//       file: fileDoc._id,
//       user: req.user.id,
//       ...aiResult,
//     });

//     fileDoc.aiInsight = aiDoc._id;
//     await fileDoc.save();

//     res.status(200).json({ message: "File uploaded successfully", file: fileDoc, ai: aiDoc });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "File upload failed", error });
//   }
// });

// // Get All Files for a User
// router.get("/", protect, async (req, res) => {
//   try {
//     const files = await File.find({ user: req.user.id })
//       .populate("aiInsight")
//       .sort({ uploadedAt: -1 });
//     res.json(files);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching files" });
//   }
// });

// // Get Single File Details
// router.get("/:id", protect, async (req, res) => {
//   try {
//     const file = await File.findById(req.params.id).populate("aiInsight");
//     if (!file) return res.status(404).json({ message: "File not found" });
//     res.json(file);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching file" });
//   }
// });




// // Delete File
// router.delete("/:id", protect, async (req, res) => {
//   try {
//     const file = await File.findById(req.params.id);
//     if (!file) return res.status(404).json({ message: "File not found" });

//     // Check ownership
//     if (file.user.toString() !== req.user.id) {
//       return res.status(403).json({ message: "Not authorized" });
//     }

//     // Delete from Cloudinary
//     await cloudinary.uploader.destroy(file.cloudPublicId);

//     // Delete from MongoDB
//     await file.deleteOne();

//     res.json({ message: "File deleted successfully" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error deleting file", error });
//   }
// });

// export default router;
