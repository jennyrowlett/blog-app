# Original prompt

My original prompt: "Here are node js routes and ejs views. I am building an application where a user can post blog posts. I have already implemented the create and read operations out of CRUD. Can you please implement the update and delete operations? Read through the description below before implementing. Do not change the model schema or how I implemented create and read.

Here are routes to implement in routes/posts.js

- GET /blog-posts/:blogId/edit - edit and make changes to the blog post
- POSt /blog-posts/:blogId/delete - delete the blog post"

# Prompting the Copilot to assist me in writing my prompt

I prompted Copilot to help me come up with a better prompt: "Can you add add stuff about what mongoose operations potentially to use. Do not be too verbose <prompt above>"

LLM response: "Here are node js routes and ejs views. I am building an application where a user can post blog posts. I have already implemented the create and read operations out of CRUD. Can you please implement the update and delete operations? Do not change the model schema or how I implemented create and read.

Routes to implement in routes/posts.js:

- GET /blog-posts/:blogId/edit - Fetch blog post by blogId, render edit.ejs pre-populated with existing data
- POST /blog-posts/:blogId/edit - Handle edit form submission, update blog post in database, redirect to /blog-posts/:blogId
- POST /blog-posts/:blogId/delete - Delete blog post by blogId, redirect to /

Views to implement in views/:

- edit.ejs - Edit form mirroring create form fields (title, text, imageUrl, tags), POSTs to /blog-posts/:blogId/edit. Use same header/footer includes and CSS classes as other views.

Implementation rules:

- Split and trim comma-separated tags string into an array before saving
- Dynamically calculate wordCount from text, do not take it from the form
- Wrap all database operations in try/catch and log errors
- Do not add any fields to the model schema

Suggested Mongoose operations:

- Blog.findById() - fetch post for the edit form
- Blog.findByIdAndUpdate() - update post on edit form submission
- Blog.findByIdAndDelete() - delete post
  "

I used this prompt to create my application. It created routes and views but it did not display a way for the user to edit the blog post. I needed to tell copilot to add buttons for the user to interact with the edit form and delete the post.

Conclusion: I still ned to work on my prompting.
