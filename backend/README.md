# CloudTask Backend - MERN Stack Task Management System

## Files and Structure

### package.json
- Defines the project dependencies including Express, Mongoose, and other necessary packages
- Scripts:
  - `start`: Runs the server with `node server.js`
  - `dev`: Runs the server with nodemon for development (requires nodemon to be installed)
  - `test`: Placeholder for testing (not implemented yet)

### .env.example
- Template for environment variables:
  - `PORT`: The port the server will listen on (default: 5000)
  - `MONGODB_URI`: MongoDB connection string (default: mongodb://localhost:27017/cloudtask)

### .gitignore
- Ignores:
  - `node_modules/`: Node.js dependencies
  - `.env`: Environment variables (not to be committed)
  - `.env.local`: Local environment variables
  - `*.log`: Log files
  - `.DS_Store`: macOS system files
  - `backend/`: The entire backend directory (likely to ignore build artifacts)

### config/
- **db.js**: MongoDB connection logic using Mongoose

### controllers/
- **taskController.js**: Handles business logic for task operations (create, read, update, delete)

### models/
- **task.js**: Mongoose schema and model definition for Task

### routes/
- **health.js**: Health check endpoint
- **tasks.js**: API routes for task management

### server.js
- Main entry point that initializes Express, connects to MongoDB, and sets up routes

## How to Run

1. Install dependencies:
   ```
   cd backend
   npm install
   ```

2. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Modify `.env` with your MongoDB URI if needed

3. Start the server:
   - For development (with auto-reload):
     ```
     npm run dev
     ```
   - For production:
     ```
     npm start
     ```

## API Endpoints

- **GET /** - Health check (returns 200 OK)
- **GET /api/tasks** - Get all tasks (optionally filter by status)
- **GET /api/tasks/:id** - Get a single task by ID
- **POST /api/tasks** - Create a new task
- **PUT /api/tasks/:id** - Update a task by ID
- **DELETE /api/tasks/:id** - Delete a task by ID

## Task Fields

- `title`: Required string, trimmed
- `description`: Optional string, default empty
- `priority`: Enum (low, medium, high), default medium
- `status`: Enum (pending, in-progress, completed), default pending
- `dueDate`: Required date

## Error Handling

- Input validation errors return 400 with detailed messages
- Task not found returns 404
- Server errors return 500
- MongoDB connection errors cause application to exit

## Notes

- The backend uses environment variables for configuration
- Never commit `.env` file to version control (it's in .gitignore)
- All data is stored in MongoDB (local by default)
- The system is designed to be maintainable and beginner-friendly