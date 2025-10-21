import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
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
  height: {
    type: Number,
    min: 0,
    max: 300 // cm
  },
  weight: {
    type: Number,
    min: 0,
    max: 500 // kg
  },
  allergies: [{
    type: String
  }],
  medications: [{
    name: String,
    dosage: String,
    frequency: String,
    startDate: Date,
    endDate: Date
  }],
  conditions: [{
    name: String,
    diagnosedDate: Date,
    status: {
      type: String,
      enum: ['active', 'managed', 'resolved']
    }
  }],
  emergencyContacts: [{
    name: String,
    relationship: String,
    phone: String,
    email: String
  }]
}, {
  timestamps: true
});

// Create profile when user is created
profileSchema.statics.createProfile = async function(userId) {
  try {
    const profile = await this.create({ user: userId });
    return profile;
  } catch (error) {
    throw new Error('Error creating profile: ' + error.message);
  }
};

// Update profile fields
profileSchema.methods.updateProfile = async function(updates) {
  Object.keys(updates).forEach(key => {
    if (updates[key] !== undefined) {
      this[key] = updates[key];
    }
  });
  return await this.save();
};

const Profile = mongoose.model('Profile', profileSchema);

export default Profile;