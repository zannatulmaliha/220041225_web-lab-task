const express = require('express');
const {
    createBooking,
    getBookings
} = require('../controllers/bookingController');

const router = express.Router();

// GET all bookings
router.get('/', getBookings);

// POST a new booking
router.post('/', createBooking);

module.exports = router;
