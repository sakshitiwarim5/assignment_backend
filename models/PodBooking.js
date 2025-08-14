const mongoose = require('mongoose');

const PodBookingSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    pod: { type: mongoose.Schema.Types.ObjectId, ref: 'Pod', required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: { type: String, enum: ['booked', 'cancelled', 'completed'], default: 'booked' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PodBooking', PodBookingSchema);