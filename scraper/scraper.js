import axios from "axios";
import * as cheerio from "cheerio";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/book_explorer";
const BASE_URL = (process.env.BASE_URL || "https://books.toscrape.com/").replace(/\/+$/, "") + "/";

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

const Book = mongoose.model("Book", bookSchema);

function parsePrice(text) {
  // Example: '£51.77'
  const m = text.match(/([\d\.]+)/);
  return m ? parseFloat(m[1]) : null;
}

function parseRating(classList) {
  // class like "star-rating Three"
  const ratingMap = { "One": 1, "Two": 2, "Three": 3, "Four": 4, "Five": 5 };
  const parts = classList.split(/\s+/);
  for (const p of parts) {
    if (ratingMap[p]) return ratingMap[p];
  }
  return null;
}

function absolutize(url) {
  if (!url) return url;
  if (url.startsWith("http")) return url;
  if (url.startsWith("//")) return "https:" + url;
  // Resolve ../ and relative paths against BASE_URL
  const a = new URL(url, BASE_URL);
  return a.href;
}

async function crawlPage(url) {
  const { data } = await axios.get(url);
  const $ = cheerio.load(data);
  const bookCards = $(".product_pod");

  const books = [];
  bookCards.each((_, el) => {
    const title = $(el).find("h3 a").attr("title")?.trim() || $(el).find("h3 a").text().trim();
    const relUrl = $(el).find("h3 a").attr("href");
    const url = absolutize(relUrl);
    const priceText = $(el).find(".price_color").text().trim();
    const price = parsePrice(priceText);
    const availabilityText = $(el).find(".availability").text().replace(/\s+/g, " ").trim();
    const inStock = /in stock/i.test(availabilityText);
    const ratingClass = $(el).find(".star-rating").attr("class") || "";
    const rating = parseRating(ratingClass);
    let thumb = $(el).find("img").attr("src");
    thumb = absolutize(thumb);

    books.push({ title, price, inStock, stockText: availabilityText, rating, url, thumbnail: thumb });
  });

  // next link
  let nextUrl = null;
  const nextLi = $(".next a").attr("href");
  if (nextLi) {
    nextUrl = new URL(nextLi, url).href;
  }

  return { books, nextUrl };
}

async function scrapeAll() {
  console.log("Connecting to MongoDB:", MONGODB_URI);
  await mongoose.connect(MONGODB_URI);

  const startUrl = BASE_URL + "catalogue/page-1.html";
  let url = startUrl;
  let total = 0;
  const bulkOps = [];

  while (url) {
    console.log("Scraping:", url);
    const { books, nextUrl } = await crawlPage(url);
    for (const b of books) {
      bulkOps.push({
        updateOne: {
          filter: { url: b.url },
          update: { $set: b },
          upsert: true
        }
      });
    }
    total += books.length;
    url = nextUrl;
  }

  if (bulkOps.length) {
    await Book.bulkWrite(bulkOps, { ordered: false });
  }

  const count = await Book.countDocuments();
  console.log(`Scraped ${total} entries. DB now has ${count} books.`);

  await mongoose.disconnect();
}

scrapeAll().catch(err => {
  console.error(err);
  process.exit(1);
});
