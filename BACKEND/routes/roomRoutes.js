import express from "express";
import Booking from "../models/Booking.js";

const router = express.Router();

// CREATE a booking
router.post("/", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ message: "Booking confirmed!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Booking failed!" });
  }
});

// GET all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings!" });
  }
});

export default router;
