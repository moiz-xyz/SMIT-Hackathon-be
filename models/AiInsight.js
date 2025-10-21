// import mongoose from "mongoose";

// const aiInsightSchema = new mongoose.Schema({
//   file: { type: mongoose.Schema.Types.ObjectId, ref: "File" },
//   user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//   englishSummary: String,
//   romanUrduSummary: String,
//   highlights: [String],
//   suggestedQuestions: [String],
//   suggestions: {
//     foodsToAvoid: [String],
//     foodsToEat: [String],
//     homeRemedies: [String],
//   },
//   createdAt: { type: Date, default: Date.now },
// });

// export default mongoose.model("AiInsight", aiInsightSchema);


import mongoose from "mongoose";

const aiInsightSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  reportId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "File",
    required: true
  },
  // Structured analysis
  englishSummary: {
    type: String,
    required: true
  },
  romanUrduSummary: {
    type: String
  },
  highlights: [{
    type: String,
    required: true
  }],
  suggestedQuestions: [{
    type: String
  }],
  suggestions: {
    foodsToAvoid: [{
      type: String
    }],
    foodsToEat: [{
      type: String
    }],
    homeRemedies: [{
      type: String
    }]
  },
  // Raw content from AI
  content: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    required: true
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for id to match frontend expectations
aiInsightSchema.virtual('id').get(function() {
  return this._id.toHexString();
});

// Auto-populate user and report references
aiInsightSchema.pre('find', function() {
  this.populate('user', '-password');
  this.populate('reportId');
});

aiInsightSchema.pre('findOne', function() {
  this.populate('user', '-password');
  this.populate('reportId');
});

const AiInsight = mongoose.model("AiInsight", aiInsightSchema);
export default AiInsight;







// import mongoose from "mongoose";

// const aiInsightSchema = new mongoose.Schema({
//   user: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true,
//   },
//   reportId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "File",
//     required: true,
//   },
//   content: {
//     type: String,
//     required: true,
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// const AiInsight = mongoose.model("AiInsight", aiInsightSchema);
// export default AiInsight;
