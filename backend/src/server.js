import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import pageRoutes from "./routes/pageRoutes.js";

dotenv.config();

//connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/pages", pageRoutes);

app.get("/", (req, res) => {
  res.send("CMS Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});