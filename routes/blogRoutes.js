import express from "express";
import {
  createBlog,
  getAllBlogs,
//   updateBlog,
  deleteBlog
} from "../controllers/blogController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllBlogs);
router.post("/", protect, createBlog);
// router.put("/:id", protect, updateBlog);
router.delete("/:id", protect, deleteBlog);

export default router;
