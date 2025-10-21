import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import {
  getProfile,
  updateProfile,
  addEmergencyContact,
  removeEmergencyContact,
  addMedication,
  removeMedication,
  addCondition,
  updateCondition
} from '../controllers/profileController.js';

const router = express.Router();

// Base route: /api/profile

// Get and update profile
router.get('/', protect, getProfile);
router.put('/', protect, updateProfile);

// Emergency contacts
router.post('/emergency-contacts', protect, addEmergencyContact);
router.delete('/emergency-contacts/:contactId', protect, removeEmergencyContact);

// Medications
router.post('/medications', protect, addMedication);
router.delete('/medications/:medicationId', protect, removeMedication);

// Medical conditions
router.post('/conditions', protect, addCondition);
router.put('/conditions/:conditionId', protect, updateCondition);

export default router;




// GET    /api/profile              - Get user profile
// PUT    /api/profile              - Update profile
// POST   /api/profile/emergency-contacts     - Add emergency contact
// DELETE /api/profile/emergency-contacts/:id - Remove emergency contact
// POST   /api/profile/medications           - Add medication
// DELETE /api/profile/medications/:id       - Remove medication
// POST   /api/profile/conditions            - Add condition
// PUT    /api/profile/conditions/:id        - Update condition