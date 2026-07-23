import mongoose from "mongoose";

const pageSchema = new mongoose.Schema(
  {
    title: String,
    slug: String,
    content: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Page", pageSchema);