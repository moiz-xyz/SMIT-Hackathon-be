import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true
  },
  originalName: { 
    type: String,
    required: true
  },
  fileType: { 
    type: String,
    required: true,
    enum: ['Blood Test', 'X-Ray', 'Ultrasound', 'Prescription', 'Other']
  },
  cloudUrl: { 
    type: String,
    required: true
  },
  cloudPublicId: { 
    type: String,
    required: true
  },
  dateOfReport: { 
    type: Date
  },
  uploadedAt: { 
    type: Date, 
    default: Date.now,
    required: true
  },
  aiInsight: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "AiInsight" 
  },
  type: {
    type: String,
    default: 'Report',
    required: true
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for id to match frontend expectations
fileSchema.virtual('id').get(function() {
  return this._id.toHexString();
});

// Virtual for date to match TimelineItem interface
fileSchema.virtual('date').get(function() {
  return this.dateOfReport || this.uploadedAt;
});

// Populate aiInsight by default
fileSchema.pre('find', function() {
  this.populate('aiInsight');
});

fileSchema.pre('findOne', function() {
  this.populate('aiInsight');
});

const File = mongoose.model("File", fileSchema);

export default File;







// import mongoose from "mongoose";

// const fileSchema = new mongoose.Schema({
//   user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//   originalName: String,
//   fileType: String,
//   cloudUrl: String,
//   cloudPublicId: String,
//   dateOfReport: Date,
//   uploadedAt: { type: Date, default: Date.now },
//   aiInsight: { type: mongoose.Schema.Types.ObjectId, ref: "AiInsight" },
// });

// export default mongoose.model("File", fileSchema);
