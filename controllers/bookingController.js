const Booking = require('../models/bookingModel');
const User = require('../models/userModel');
const Trainer = require('../models/trainerModel');
const mongoose = require('mongoose');

// Create new booking with validation
const createBooking = async (req, res) => {
    const { userId, trainerId, date, workoutType, notes } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(trainerId)) {
        return res.status(400).json({ error: 'Invalid User or Trainer ID' });
    }

    try {
        // 1. Validate User Membership
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        if (user.membershipType !== 'premium' && user.membershipType !== 'elite') {
            return res.status(403).json({ error: 'Membership must be premium or elite to book a trainer' });
        }

        // 2. Validate Trainer Availability (check for overlapping bookings)
        // Assuming a session is 1 hour
        const bookingDate = new Date(date);
        const startTime = bookingDate.getTime();
        const endTime = startTime + 60 * 60 * 1000; // +1 hour

        // Check if trainer exists
        const trainer = await Trainer.findById(trainerId);
        if (!trainer) {
            return res.status(404).json({ error: 'Trainer not found' });
        }

        // Simple conflict check: exact time match or within range
        const conflict = await Booking.findOne({
            trainer: trainerId,
            status: 'scheduled',
            date: {
                $gte: new Date(startTime - 59 * 60 * 1000), // Existing booking starts within 1 hour before
                $lt: new Date(endTime) // Existing booking starts before this one ends
            }
        });

        if (conflict) {
            return res.status(409).json({ error: 'Trainer is not available at this time' });
        }

        // Create booking
        const booking = await Booking.create({
            user: userId,
            trainer: trainerId,
            date: bookingDate,
            workoutType,
            notes
        });

        res.status(200).json(booking);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all bookings
const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('user', 'name email membershipType')
            .populate('trainer', 'name specialization')
            .sort({ date: 1 });
        res.status(200).json(bookings);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createBooking,
    getBookings
};
