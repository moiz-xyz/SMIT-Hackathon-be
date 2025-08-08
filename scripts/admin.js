import mongoose from "mongoose"
import dotenv from "dotenv"
import User from "../modal/UserSchema.js"

dotenv.config()

const createadmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log("Connected to MongoDB")

    // Check if admin already exists
    const existingadmin = await User.findOne({ role: "admin" })
    if (existingadmin) {
      console.log("Admin already exists")
      process.exit(0)
    }

    // Create admin user
    const admin = await User.create({
      email: "admin@gmail.com",
      password: "admin123", // This will be hashed by the User model's pre-save hook
      role: "admin",
      firstName: "admin",
      lastName: "",
      phoneNumber: "1234567890",
      address: "Main branch Address",
      isActive: true,
    })

    console.log("Admin created successfully:")
    console.log({
      email: admin.email,
      role: admin.role,
    })
    process.exit(0)
  } catch (error) {
    console.error("Error creating admin:", error)
    process.exit(1)
  }
}

createadmin()
