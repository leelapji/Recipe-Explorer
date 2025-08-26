import express from "express";
import cors from "cors";
import morgan from "morgan";
import recipeRoutes from "./routes/recipes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => res.json({ status: "ok" }));
app.use("/api/recipes", recipeRoutes);

export default app;
