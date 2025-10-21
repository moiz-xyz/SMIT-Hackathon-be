import Notification from '../models/notification.js';

export const getNotifications = async (req, res) => {
  try {
    const notes = await Notification.find({ user: req.user._id }).sort({ date: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.error('Error fetching notifications:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await Notification.findById(id);
    if (!note) return res.status(404).json({ message: 'Notification not found' });
    if (note.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });
    note.read = true;
    await note.save();
    res.json({ message: 'Marked as read', note });
  } catch (error) {
    console.error('Error marking notification read:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
