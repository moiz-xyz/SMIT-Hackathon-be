import Profile from '../models/profile.js';
import User from '../models/user.js';

// Get current user's profile
const getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile', error: error.message });
  }
};

// Update profile
const updateProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      // Create profile if it doesn't exist
      profile = await Profile.createProfile(req.user.id);
    }

    // Update fields
    await profile.updateProfile(req.body);

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile', error: error.message });
  }
};

// Add emergency contact
const addEmergencyContact = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    profile.emergencyContacts.push(req.body);
    await profile.save();

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error adding emergency contact', error: error.message });
  }
};

// Remove emergency contact
const removeEmergencyContact = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    profile.emergencyContacts = profile.emergencyContacts.filter(
      contact => contact._id.toString() !== req.params.contactId
    );
    await profile.save();

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error removing emergency contact', error: error.message });
  }
};

// Add medication
const addMedication = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    profile.medications.push(req.body);
    await profile.save();

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error adding medication', error: error.message });
  }
};

// Remove medication
const removeMedication = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    profile.medications = profile.medications.filter(
      med => med._id.toString() !== req.params.medicationId
    );
    await profile.save();

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error removing medication', error: error.message });
  }
};

// Add medical condition
const addCondition = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    profile.conditions.push(req.body);
    await profile.save();

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error adding condition', error: error.message });
  }
};

// Update medical condition
const updateCondition = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const conditionIndex = profile.conditions.findIndex(
      c => c._id.toString() === req.params.conditionId
    );

    if (conditionIndex === -1) {
      return res.status(404).json({ message: 'Condition not found' });
    }

    profile.conditions[conditionIndex] = {
      ...profile.conditions[conditionIndex].toObject(),
      ...req.body
    };

    await profile.save();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error updating condition', error: error.message });
  }
};

export {
  getProfile,
  updateProfile,
  addEmergencyContact,
  removeEmergencyContact,
  addMedication,
  removeMedication,
  addCondition,
  updateCondition
};