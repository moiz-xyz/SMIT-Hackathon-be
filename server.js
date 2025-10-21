// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import connectDB from "./config/db.js";
// import userRoutes from "./routes/authRoutes.js";

// dotenv.config();
// connectDB();

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.get("/", (req, res) => res.send("✅ API is running"));

// app.use("/api/users", userRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));





// NEW 18-10-25



import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from './config/db.js';
import authRoutes from "./routes/authRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import vitalRoutes from "./routes/vitalRoutes.js";
import aiInsightRoutes from "./routes/aiInsightRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import timelineRoutes from "./routes/timelineRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000' }));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/vitals", vitalRoutes);
app.use("/api/ai-insights", aiInsightRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/timeline", timelineRoutes);
app.use("/api/profile", profileRoutes);

app.get("/", (req, res) => res.send("✅ API is running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
