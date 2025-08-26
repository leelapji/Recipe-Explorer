import express from "express";
import Recipe from "../models/Recipe.js";

const router = express.Router();

const parseOpNumber = (value) => {
  if (!value) return null;
  const m = String(value).match(/^(>=|<=|=|>|<)\s*([0-9]+(?:\.[0-9]+)?)$/);
  if (!m) return null;
  const [, op, n] = m;
  const num = Number(n);
  return { op, num };
};

const buildNumeric = (parsed) => {
  if (!parsed) return undefined;
  const map = { ">=": "$gte", "<=": "$lte", ">": "$gt", "<": "$lt", "=": undefined };
  if (!map[parsed.op]) return parsed.num; // '=' exact
  return { [map[parsed.op]]: parsed.num };
};

// GET /api/recipes?page&limit  (sorted by rating desc)
router.get("/", async (req, res) => {
  try {
    const page  = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
    const skip  = (page - 1) * limit;

    const [total, data] = await Promise.all([
      Recipe.countDocuments({}),
      Recipe.find({})
        .sort({ rating: -1, _id: 1 })
        .skip(skip)
        .limit(limit)
        .lean()
    ]);

    res.json({ page, limit, total, data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/recipes/search?... (supports optional pagination)
router.get("/search", async (req, res) => {
  try {
    const q = {};
    const { title, cuisine } = req.query;

    if (title)   q.title = { $regex: title, $options: "i" };
    if (cuisine) q.cuisine = { $regex: `^${cuisine}$`, $options: "i" };

    const rating     = buildNumeric(parseOpNumber(req.query.rating));
    const total_time = buildNumeric(parseOpNumber(req.query.total_time));
    const calories   = buildNumeric(parseOpNumber(req.query.calories));

    if (rating !== undefined)     q.rating = rating;
    if (total_time !== undefined) q.total_time = total_time;
    if (calories !== undefined)   q.nutrients_calories = calories;

    const page  = req.query.page ? Math.max(parseInt(req.query.page) || 1, 1) : null;
    const limit = req.query.limit ? Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100) : null;

    let cursor = Recipe.find(q).sort({ rating: -1, _id: 1 });
    if (page && limit) cursor = cursor.skip((page - 1) * limit).limit(limit);

    const [total, data] = await Promise.all([
      page && limit ? Recipe.countDocuments(q) : Promise.resolve(undefined),
      cursor.lean()
    ]);

    res.json(page && limit ? { page, limit, total, data } : { data });
  } catch (e) {
    console.error(e);
    res.status(400).json({ error: "Invalid query parameters" });
  }
});

export default router;
