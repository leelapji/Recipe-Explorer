import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Recipe from "../src/models/Recipe.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
const DATA_PATH = process.argv[2] || path.join(process.cwd(), "US_recipes.json");

const toNumberOrNull = (v) => {
  if (v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null; // "NaN" → null, invalid → null
};

const extractCalories = (nutrients) => {
  if (!nutrients || !nutrients.calories) return null;
  const m = String(nutrients.calories).match(/([0-9]+(?:\.[0-9]+)?)/);
  return m ? Number(m[1]) : null;
};

(async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    const json = JSON.parse(raw);
    const arr = Array.isArray(json) ? json : Object.values(json);

    const docs = arr.map((r) => {
      const doc = {
        cuisine: r.cuisine ?? null,
        title: r.title ?? null,
        rating: toNumberOrNull(r.rating),
        prep_time: toNumberOrNull(r.prep_time),
        cook_time: toNumberOrNull(r.cook_time),
        total_time: toNumberOrNull(r.total_time),
        description: r.description ?? null,
        nutrients: r.nutrients || null,
        serves: r.serves ?? null
      };
      doc.nutrients_calories = extractCalories(doc.nutrients);
      return doc;
    });

    await Recipe.deleteMany({});
    const res = await Recipe.insertMany(docs, { ordered: false });
    console.log(`✅ Imported ${res.length} recipes from ${path.basename(DATA_PATH)}`);
    process.exit(0);
  } catch (e) {
    console.error("❌ Import failed:", e.message);
    process.exit(1);
  }
})();
