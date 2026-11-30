const express = require("express");
const router = express.Router();
const blogService = require("../services/blogService");

/* GET blog post by single id */
router.get("/:blogId", async function (req, res, next) {
  let selectedBlog = null;

  try {
    // Try to find blog by id in database
    selectedBlog = await blogService.find(req.params.blogId);
  } catch (err) {
    console.log("Error fetching blog from database", err);
  }

  // Render blog post
  res.render("blogPost", {
    title: selectedBlog ? selectedBlog.title : "Untitled Blog",
    blogPost: selectedBlog,
  });
});

/* POST new blog post. */
router.post("/", async function (req, res, next) {
  const text = req.body.text || "";

  // Create what will be blog params
  const blogData = {
    title: req.body.title,
    text: text,
    imageUrl: req.body.imageUrl,
    tags: req.body.tags
      ? req.body.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [],
    wordCount: text.trim().split(/\s+/).filter(Boolean).length,
  };

  // Create new blog
  let newBlog = null;

  // Try and save blog to database, catch errors if fails
  try {
    newBlog = await blogService.create(blogData);
  } catch (err) {
    console.log("Error saving blog to database:", err);
    req.session.error = "Error saving blog. Please try again";
    req.session.formData = req.body;
    return res.redirect("/");
  }

  // Redirect to home page
  res.redirect("/");
});

/* GET edit form for a blog post */
router.get("/:blogId/edit", async function (req, res, next) {
  let selectedBlog = null;

  try {
    // Try to find blog by id in database
    selectedBlog = await blogService.find(req.params.blogId);
  } catch (err) {
    console.log("Error fetching blog for edit", err);
  }

  if (!selectedBlog) {
    // If no blog found, redirect to home page with error message
    req.session.error = "Blog post not found";
    return res.redirect("/");
  }

  res.render("edit", {
    title: selectedBlog.title
      ? `Edit: ${selectedBlog.title}`
      : "Edit Blog Post",
    blogPost: selectedBlog,
  });
});

/* POST edits to a blog post */
router.post("/:blogId/edit", async function (req, res, next) {
  const text = req.body.text || "";

  const blogData = {
    title: req.body.title,
    text: text,
    imageUrl: req.body.imageUrl,
    tags: req.body.tags
      ? req.body.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [],
    wordCount: text.trim().split(/\s+/).filter(Boolean).length,
  };

  try {
    // Try to update blog in database with new data, catch errors if fails
    await blogService.update(req.params.blogId, blogData);
  } catch (err) {
    console.log("Error updating blog in database:", err);
    req.session.error = "Error updating blog. Please try again";
    req.session.formData = req.body;
    return res.redirect(`/blog-posts/${req.params.blogId}/edit`);
  }

  res.redirect(`/blog-posts/${req.params.blogId}`); // Redirect to the blog post page after successful edit
});

/* POST delete a blog post */
router.post("/:blogId/delete", async function (req, res, next) {
  try {
    // Try to delete blog from database, catch errors if fails
    await blogService.remove(req.params.blogId);
  } catch (err) {
    console.log("Error deleting blog from database:", err);
    req.session.error = "Error deleting blog. Please try again";
    return res.redirect(`/blog-posts/${req.params.blogId}`);
  }

  res.redirect("/");
});

// Export router
module.exports = router;
