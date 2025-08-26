import mongoose from "mongoose";

const NutrientsSchema = new mongoose.Schema(
  {
    calories: String,
    carbohydrateContent: String,
    cholesterolContent: String,
    fiberContent: String,
    proteinContent: String,
    saturatedFatContent: String,
    sodiumContent: String,
    sugarContent: String,
    fatContent: String,
    unsaturatedFatContent: String
  },
  { _id: false }
);

const RecipeSchema = new mongoose.Schema(
  {
    cuisine: { type: String, index: true },
    title:  { type: String, index: true },
    rating: { type: Number, default: null, index: true },
    prep_time:  { type: Number, default: null },
    cook_time:  { type: Number, default: null },
    total_time: { type: Number, default: null, index: true },
    description: String,
    nutrients: NutrientsSchema,
    serves: String,

    // derived field to support numeric filter on calories like <= 400
    nutrients_calories: { type: Number, default: null, index: true }
  },
  { timestamps: true }
);

export default mongoose.model("Recipe", RecipeSchema);
