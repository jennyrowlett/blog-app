const express = require("express");
const router = express.Router();
const blogService = require("../services/blogService");

/* GET home page. */
router.get("/", async function (req, res, next) {
  blogPosts = await blogService.list();
  res.render("index", {
    title: "Blog Post List",
    blogPosts: blogPosts,
  });
});

module.exports = router;
