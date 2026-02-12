const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    movie: String,
    time: String,
    seats: Number,
    price: Number,
    userId: String,
    bookingDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Booking", BookingSchema);
