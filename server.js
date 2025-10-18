import express from "express";
import "dotenv/config";
import userRoutes from "./routes/user.js"
import connectDB from "./config/db.js";
import cors from "cors";
import passport from "passport";
import session from "express-session";
import "./config/passport.js";

const PORT = process.env.PORT || 4000;

const app = express();
// Middleware
app.use(express.json());

app.use(cors());

// Connect to DB
connectDB();

app.use(session({
  secret: process.env.SESSION_SECRET ,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, 
    httpOnly: true,
  }
}));

// Passport initialization
app.use(passport.initialize());
app.use(passport.session()); 

// Routes
app.use("/api", userRoutes);

app.get("/", (req, res) => {
  res.send("Server is running");
});


// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
