// Required paths
const express = require("express");
const os = require("os");
const path = require("path");
const serveStatic = require("serve-static");
const app = express();
const mongoose = require("mongoose");

// Set up database
// Get PORT with a default value
const port = process.env.PORT || 3000;

// Use the MONGODB_URI environment variable to connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Create routes
const blogPostsHandler = require("./routes/posts");
const indexRouter = require("./routes/index");
const apiBlogRouter = require("./routes/api/api-blog");

// Needed to access req.body
app.use(express.urlencoded({ extended: false }));
app.use(express.json()); // Parse JSON bodies

// Set up EJS as the view engine and specify the views directory
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Route setup
app.use("/", indexRouter);
app.use("/blog-posts", blogPostsHandler); // Any /blog-posts/... request goes to posts.js
app.use("/api/blog", apiBlogRouter); // REST API routes for blogs

// Add servestatic the root path, mapped to 'public' directory
// This will serve any matching paths/files in that directory at the root path
app.use(serveStatic(path.join(__dirname, "public")));

// Catch-all route for unmatched paths
app.use((req, res) => {
  res.status(404).send("404 Error");
});

module.exports = app;
