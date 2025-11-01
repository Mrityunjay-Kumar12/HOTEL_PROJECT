import express from "express";
import Booking from "../models/Booking.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});

router.post("/", async (req, res) => {
  const newBooking = new Booking(req.body);
  await newBooking.save();
  res.json({ message: "Booking successful!" });
});

export default router;
