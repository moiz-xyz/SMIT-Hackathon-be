// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   username: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true }
// }, { timestamps: true });


// export default mongoose.model("User", userSchema);




import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  avatarUrl: { 
    type: String,
    default: 'https://picsum.photos/seed/default/100/100' // Default avatar
  },
  phone: { 
    type: String 
  },
  dateOfBirth: { 
    type: Date 
  },
  gender: { 
    type: String,
    enum: ['male', 'female', 'other']
  },
  bloodGroup: { 
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
  },
  isVerified: { 
    type: Boolean, 
    default: false 
  },
  verificationToken: { 
    type: String 
  }
}, { 
  timestamps: true,
  toJSON: {
    virtuals: true,
    // Don't include password in JSON output
    transform: function(doc, ret) {
      delete ret.password;
      delete ret.verificationToken;
      return ret;
    }
  }
});

// Add virtual for id to match frontend expectations
userSchema.virtual('id').get(function() {
  return this._id.toHexString();
});

const User = mongoose.model("User", userSchema);

export default User;








// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   username: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   // isVerified: { type: Boolean, default: false },  // ✅ email verification ke liye
//   // verificationToken: { type: String }             // ✅ token store karne ke liye
// }, { timestamps: true });

// export default mongoose.model("User", userSchema);
