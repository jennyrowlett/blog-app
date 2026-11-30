# Assignment 6: Completing Your FullStack App and Deployment

## App Description

This is a full-stack blog application where users can create, read, update, and delete blog posts. The backend is built with Express and MongoDB, providing a REST API for all CRUD operations. The frontend is built with Vue, TypeScript, and Vite, displaying a gallery of blog posts with tag filtering and full post detail views.

Users can:

- Create blog posts with a title, text, image URL, and tags
- View a gallery of all blog posts
- Filter posts by tag
- Click a post to view the full details
- Edit and delete existing posts

## Running Locally

### Backend (Port 3000)

The backend lives in a separate repository (https://github.com/Harvard-CSCIE31-Classroom/assignment-rest-apis-jennyrowlett). To run it locally:

1. Clone the backend repo folder and navigate to it
2. Install dependencies
   ```
   npm install
   ```
3. Create a `.env` file in the root of the backend project with:
   ```
   MONGODB_URI=your-mongodb-connection-string
   PORT=3000
   ```
4. Start the backend server
   ```
   npm start
   ```
5. The API will be available at `http://localhost:3000`

---

### Frontend (Port 5175)

From this project folder:

1. Install dependencies
   ```
   npm install
   ```
2. Create a `.env` file in the root of this project with:
   ```
   VITE_API_URL=http://localhost:3000
   ```
3. Start the dev server
   ```
   npm run dev
   ```
4. Open `http://localhost:5175` in your browser

## Render links

- Vue: https://assignment-6-final-project-fullstack-app-rjax.onrender.com
- Express: https://assignment-rest-apis-jennyrowlett.onrender.com

## Overview

This assignment is for you to connect your Vue frontend to your backend API and deploy your application. You should use the same backend API you created for Assignment 4. The main goal is to have a working full-stack application that you can deploy and share with others.

## Core Requirements

The core requirements for this assignment can be found in the Canvas assignment description. Please refer to that for the specific tasks you need to complete. The main focus of this assignment is to implement a Vue application that supports all four CRUD operations for your data. You may choose to implement additional features or styling, but the core functionality must be present and working.

### Version control & documentation

- We provide one github repo for this assignment.
- You may require more than one repo for this assignment. You'll need the Express backend for your REST API, and a separate repo for your Vue frontend. You may choose to have both projects in one repo if you like. Or, if your Assignment 4 repo hasn't changed for this project, you can simply refer to it in your README as-is.
- Authentication and user accounts are not required for this assignment, but you may choose to implement it if you like. Doing so will require additional work on both the frontend and backend, so be sure to plan accordingly if you choose to implement it.
- Commit your code regularly with meaningful messages.
- Include a short `README.md` (edit this one) describing:
  - What the app does
  - Your deployment links (both GitHub repo and Render URL for Express and Vue app)

### Deploy your app

- Deploy to Render (recommended) or DigitalOcean.
  - Refer to FTI's post in [Ed Discussion](https://edstem.org/us/courses/94002/discussion/7751223) for information on how to configure access to your GitHub repo from Render. **It's no longer necessary to make a copy of your repo and manually add the teaching staff as collaborators to it.**
- Remember that `npm run build` runs on Render, so make sure that your build command is set to `npm run build` and your publish directory is set to `dist` in your Render settings.
- Verify that visiting your public URL displays the app.

### Submit your github repo URL to Canvas, and include the urls to github and your deployed app in your README.md.
