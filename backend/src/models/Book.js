import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, index: true },
  price: { type: Number, index: true },
  inStock: { type: Boolean, index: true },
  stockText: String,
  rating: { type: Number, index: true },
  url: { type: String, unique: true },
  thumbnail: String,
  createdAt: { type: Date, default: Date.now }
});

bookSchema.index({ title: "text" });

export const Book = mongoose.model("Book", bookSchema);
