import express from "express";
import { Book } from "../models/Book.js";

export const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      q,
      rating,
      minPrice,
      maxPrice,
      inStock
    } = req.query;

    const query = {};

    if (q) {
      // case-insensitive title search
      query.title = { $regex: q, $options: "i" };
    }

    if (rating) {
      const list = String(rating)
        .split(",")
        .map((n) => parseInt(n, 10))
        .filter((n) => n >= 1 && n <= 5);
      if (list.length) query.rating = { $in: list };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    if (typeof inStock !== "undefined") {
      if (String(inStock).toLowerCase() === "true") query.inStock = true;
      else if (String(inStock).toLowerCase() === "false") query.inStock = false;
    }

    const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    const [items, total] = await Promise.all([
      Book.find(query).sort({ createdAt: -1, _id: 1 }).skip(skip).limit(parseInt(limit, 10)),
      Book.countDocuments(query)
    ]);

    res.json({
      data: items,
      meta: {
        total,
        page: parseInt(page, 10),
        pages: Math.ceil(total / parseInt(limit, 10)),
        limit: parseInt(limit, 10)
      }
    });
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Not found" });
    res.json(book);
  } catch (err) {
    next(err);
  }
});
