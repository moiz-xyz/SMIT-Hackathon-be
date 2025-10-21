import mongoose from "mongoose";

const vitalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  bloodPressure: {
    systolic: {
      type: Number,
      required: true,
    },
    diastolic: {
      type: Number,
      required: true,
    },
  },
  bloodSugar: {
    type: Number,
    required: true,
  },
  heartRate: {
    type: Number,
  },
  weight: {
    type: Number,
    required: true,
  },
  temperature: {
    type: Number,
  },
  bmi: {
    type: Number,
  },
  note: String,
  date: {
    type: Date,
    default: Date.now,
    required: true,
  },
  type: {
    type: String,
    default: 'Vitals',
    required: true,
  }
});

// Virtual field for alerts based on thresholds
vitalSchema.virtual('alerts').get(function() {
  let alerts = [];
  if (this.bloodSugar > 130) {
    alerts.push('High fasting blood sugar');
  }
  if (this.bloodPressure?.systolic > 140 || this.bloodPressure?.diastolic > 90) {
    alerts.push('High blood pressure');
  }
  return alerts;
});

// Ensure virtuals are included in JSON
vitalSchema.set('toJSON', { virtuals: true });
vitalSchema.set('toObject', { virtuals: true });

const Vital = mongoose.model("Vital", vitalSchema);

export default Vital;













// import mongoose from "mongoose";

// const vitalSchema = new mongoose.Schema({
//   user: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true,
//   },
//   bp: String,
//   sugar: Number,
//   weight: Number,
//   note: String,
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// const Vital = mongoose.model("Vital", vitalSchema);

// export default Vital;
