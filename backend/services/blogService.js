const Blog = require("../models/blogModel");

// list
function list() {
  return Blog.find({});
}

// find
function find(id) {
  return Blog.findById(id);
}

// create
function create(blogData) {
  return new Blog(blogData).save();
}

// update
function update(id, updates, options = {}) {
  return Blog.findByIdAndUpdate(id, updates, options);
}

// remove
function remove(id) {
  return Blog.findByIdAndDelete(id);
}

module.exports = {
  list,
  find,
  create,
  update,
  remove,
};
