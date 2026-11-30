# Assignment 4: Express and REST APIs

## Overview

This assignment is for you to modify your Express app from Assignment 3 to add a REST API that provides all four CRUD services. You will also deploy this updated version of your app to the web.

## Core Requirements

The core requirements for this assignment can be found in the Canvas assignment description. Please refer to that for the specific tasks you need to complete. The main focus of this assignment is to implement a REST API in your Express app, and to handle CORS and preflight requests appropriately. Also note the assignnment's requirement to submit documentation on your use of Copilot if you choose to use it. (see Canvas assignment description for details).

### Version control & documentation

- Start with the github repo provided in Github Classroom.
- Copy your Express application from Assignment 3 into this new repo to use as a starting point for your work on this assignment. **Be sure not to copy the .git directory from your Assignment 3 repo**, as that will cause problems with the git history in this new repo. You can just copy the files and directories that make up your Express app (e.g., `app.js`, `views/`, `public/`, etc.) into this new repo.
- Commit your code regularly with meaningful messages.
- Include a short `README.md`(edit this one) describing:
  - What the app does
  - How to run it locally (`node server.js` or `npm start`)
  - Your deployment link

### Deploy your app

- Deploy to Render (recommended) or Digital Ocean.
  - Refer to FTI's post in [Ed Discussion](https://edstem.org/us/courses/94002/discussion/7751223) for information on how to configure access to your github repo from Render. **It's no longer necessary to make a copy of your repo and manually add the teaching staff as collaborators to it.**
- Dont forget to configure your environment variables in Render, and to whitelist your Render app's IP address in your MongoDB Atlas cluster settings to allow connections from your deployed app. .
- Verify that visiting your public URL displays the dynamic info.

# My Implementation

### App description

- This application is a simple app where users can create, read, update and delete blog posts. It uses Express routing and views. It also makes use of MongoDB for data storage. It has a REST API that provides all four CRUD services.
  Users can:
  - Create and submit blog posts using an HTML form.
  - Include a blog text, image url, and blog tags with each post.
  - View a list of all blog posts.
  - Click on the post title and view the full blog post.
  - Edit and delete posts.
  - Interact with the REST API to perform CRUD operations.

## How to Run

1. Install dependencies: `npm install`
2. For production in Render, start the server with `npm start`.
3. For development with automatic reload: `npm run start-dev`.
4. Visit: `http://localhost:3000`

### Deployment link

- https://assignment-rest-apis-jennyrowlett.onrender.com
