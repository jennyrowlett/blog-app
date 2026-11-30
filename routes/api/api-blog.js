const express = require("express");
const blogService = require("../../services/blogService");
const cors = require("cors");
const router = express.Router();

// Enable CORS for all routes
router.use(
  cors({
    origin: function (origin, callback) {
      const allowed = [
        "http://localhost:5175",
        "http://localhost:5173",
        "https://assignment-6-final-project-fullstack-app-rjax.onrender.com",
      ];
      if (!origin || allowed.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

// list all blogs
router.get("/", async (req, res, next) => {
  try {
    const blogs = await blogService.list();
    return res.status(200).json(blogs);
  } catch (err) {
    next(err);
  }
});

// get one blog by id
router.get("/:blogId", async (req, res, next) => {
  try {
    if (!req.params.blogId) {
      return res.status(400).json({ error: "Blog ID is required" });
    }
    const blog = await blogService.find(req.params.blogId);
    if (!blog) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    return res.status(200).json(blog);
  } catch (err) {
    next(err);
  }
});

// create blog
router.post("/", async (req, res, next) => {
  try {
    console.log("received body:", req.body); // add this
    const text = req.body.text || "";
    const blogData = {
      title: req.body.title,
      text,
      imageUrl: req.body.imageUrl,
      tags: Array.isArray(req.body.tags)
        ? req.body.tags
        : req.body.tags
          ? req.body.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : [],
      wordCount: text.trim().split(/\s+/).filter(Boolean).length,
    };
    console.log("blogData to save:", blogData); // add this
    const createdBlog = await blogService.create(blogData);
    return res.status(201).json(createdBlog);
  } catch (err) {
    next(err);
  }
});
// update blog
router.put("/:blogId", async (req, res, next) => {
  try {
    if (!req.params.blogId) {
      return res.status(400).json({ error: "Blog ID is required" });
    }
    const text = req.body.text || "";
    const blogData = {
      title: req.body.title,
      text,
      imageUrl: req.body.imageUrl,
      tags: Array.isArray(req.body.tags)
        ? req.body.tags
        : req.body.tags
          ? req.body.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : [],
      wordCount: text.trim().split(/\s+/).filter(Boolean).length,
      updatedAt: new Date(),
    };

    const updatedBlog = await blogService.update(req.params.blogId, blogData, {
      new: true,
    });
    if (!updatedBlog) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    return res.status(200).json(updatedBlog);
  } catch (err) {
    next(err);
  }
});

// delete blog
router.delete("/:blogId", async (req, res, next) => {
  try {
    if (!req.params.blogId) {
      return res.status(400).json({ error: "Blog ID is required" });
    }
    const deletedBlog = await blogService.remove(req.params.blogId);
    if (!deletedBlog) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    return res.status(200).json(deletedBlog);
  } catch (err) {
    next(err);
  }
});

// Router-level error handling for common API errors.
router.use((err, req, res, next) => {
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
});

module.exports = router;
