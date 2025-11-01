import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  type: { type: String, required: true }, // e.g., Deluxe, Standard, Suite
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String }, // store image URL
  available: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model("Room", roomSchema);
