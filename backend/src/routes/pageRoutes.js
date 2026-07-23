import express from "express";

import {
  getPages,
  createPage,
  updatePage,
  deletePage,
} from "../controllers/pageController.js";

const router = express.Router();

router.get("/", getPages);
router.post("/", createPage);
router.put("/:id", updatePage);
router.delete("/:id", deletePage);

export default router;