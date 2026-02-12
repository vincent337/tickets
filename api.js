const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Booking = require("../models/Booking");

/* Register / Login */
router.post("/login", async (req, res) => {
    const user = await User.create(req.body);
    res.json(user);
});

/* Book Ticket */
router.post("/book", async (req, res) => {
    const booking = await Booking.create(req.body);
    res.json(booking);
});

/* Admin view */
router.get("/bookings", async (req, res) => {
    const bookings = await Booking.find();
    res.json(bookings);
});

module.exports = router;
