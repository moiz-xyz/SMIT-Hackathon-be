
import { Schema, model } from "mongoose";
import bcrypt from "bcrypt"

const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  role: {
    type: String,
    enum: ["admin", "management", "user"],
    required: true,
  },
  googleId: String,
  photo: String,
password: {
  type: String,
  required: function() {
    return !this.googleId; 
  }
} ,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  resetOtpHash: { type: String },
  resetOtpExpiry: { type: Date },
  resetVerified: { type: Boolean, default: false }
})

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next()
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}
const User = model("User", UserSchema);
export default User;
