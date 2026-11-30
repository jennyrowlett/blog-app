# Full-Stack Blog Application

A full-stack blog application developed as part of my
Harvard Extension School coursework. Users can create,
view, edit, delete, and filter blog posts through a Vue
frontend connected to an Express REST API and MongoDB database.

## Features

- Create blog posts with titles, text, images, and tags
- Browse posts in a gallery view
- Filter posts by tag
- View individual posts through dynamic routes
- Edit and delete existing posts
- Persistent data storage with MongoDB
- REST API supporting CRUD operations

## Tech Stack

| Component | Technologies |
|-----------|-------------|
| Frontend | Vue.js, TypeScript, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API | REST |
| Deployment | Render |

## Architecture

The frontend communicates with the Express backend through
HTTP requests. The backend handles API requests and database
operations using Mongoose.

```text
Vue / TypeScript Frontend
           |
        REST API
           |
     Express Backend
           |
        Mongoose
           |
        MongoDB
```

## Repository Structure

```text
blog-app/
├── src/          # Vue frontend
├── public/       # Static frontend assets
├── backend/      # Express API and database integration
├── package.json  # Frontend dependencies
└── README.md
```

## Running Locally

### Prerequisites

- Node.js and npm
- MongoDB database

### Clone the Repository

```bash
git clone https://github.com/jennyrowlett/blog-app.git
cd blog-app
```

### Backend

Navigate to the backend directory and install dependencies.

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

Start the backend server:

```bash
npm run start-dev
```

The backend runs at `http://localhost:3000`.

### Frontend

From the repository root, install frontend dependencies:

```bash
npm install
```

Create a `.env` file in the repository root:

```env
VITE_API_URL=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Deployment

The frontend and backend were deployed separately using Render.

- [Frontend](https://assignment-6-final-project-fullstack-app-rjax.onrender.com)
- [Backend](https://assignment-rest-apis-jennyrowlett.onrender.com)

## Project Background

I developed this application through Harvard Extension School
to gain hands-on experience with full-stack development,
REST API design, database integration, and cloud deployment.
