
import { Schema, model } from "mongoose";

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
  password: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
resetOtpHash:   { type: String },        
resetOtpExpiry: { type: Date },      
resetVerified:  { type: Boolean, default: false }
})
const User = model("User", UserSchema);
export default User;
