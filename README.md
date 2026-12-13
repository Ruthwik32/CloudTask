
# CloudTask - Task Management System

## About the Project

I developed CloudTask as part of the Frigga Cloud Software Developer Intern assessment using the MERN stack.

The main purpose of this project is to help users manage their daily tasks. Users can create, edit, delete and search tasks. They can also set the priority, status and due date of each task.

I used MongoDB to store the task details so that the data is available even after refreshing the application.

## Features

- Create new tasks
- View all tasks
- Edit and delete tasks
- Set task priority and status
- Set due dates
- Search tasks by title
- Filter tasks by status and priority
- Display task counts on the dashboard
- Form validation
- Delete confirmation
- Success and error messages
- Desktop and mobile responsive design

## Technologies Used

- Frontend: React.js, JavaScript, CSS and Vite
- Backend: Node.js and Express.js
- Database: MongoDB and Mongoose
- API Integration: Axios and REST API
- Testing: Postman and Browser
- Version Control: Git and GitHub
- AI Tool: CodeZero
- Editor: VS Code

## Project Architecture

User → React Frontend → Axios → Express API → Mongoose → MongoDB

The frontend is used to display the task details and collect user input.

The backend handles API requests, validates the input and performs database operations.

MongoDB is used to store and retrieve task details.

## Folder Structure

```
CloudTask/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── .env.example
├── screenshots/
├── .gitignore
└── README.md
```

## Requirements

- Node.js (tested with v26.15.0)
- npm
- MongoDB
- Git
- VS Code (optional)

## How to Run the Project

Download or clone the repository and open the CloudTask folder.

### Backend Setup

Open a terminal and run:

```
cd backend
npm ci
```

Create a .env file inside the backend folder and add:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/cloudtask
```

Make sure MongoDB is running.

Start the backend:

```
npm start
```

Backend URL:

http://localhost:5000

To check whether the backend is running:

http://localhost:5000/api/health

### Frontend Setup

Open another terminal from the CloudTask folder.

```
cd frontend
npm ci
```

Create a .env file inside the frontend folder and add:

```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```
npm run dev
```

Open the following URL in the browser:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Check backend status |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get a single task |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Task Details

Each task contains the following details:

- Task ID
- Title
- Description
- Priority
- Status
- Due date
- Created date
- Updated date

Priority can be Low, Medium or High.

Status can be Pending, In Progress or Completed.


## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Create Task
![Create Task](screenshots/create-task.png)

### Edit Task
![Edit Task](screenshots/edit-task.png)

### Search and Filter
![Search and Filter](screenshots/search-filter.png)

### Form Validation
![Form Validation](screenshots/validation-error.png)

### Delete Confirmation
![Delete Confirmation](screenshots/delete-confirmation.png)

### Mobile View
![Mobile View](screenshots/mobile-view.png)

### Backend API Testing
![Backend API](screenshots/backend-api.png)


## Testing

I tested the backend APIs using Postman and checked the frontend functionality using the browser.

| Test | Result |
|---|---|
| Backend connection | Passed |
| MongoDB connection | Passed |
| Create task | Passed |
| Retrieve tasks | Passed |
| Edit task | Passed |
| Delete task | Passed |
| Search tasks | Passed |
| Status filter | Passed |
| Priority filter | Passed |
| Form validation | Passed |
| Data persistence | Passed |
| Mobile responsive view | Passed |

## Build and Security Check

I checked the frontend production build using:

```
npm run build
```

The build was completed successfully.

During development, I found four dependency vulnerabilities in the frontend. I updated the affected packages and tested the application again.

| Check | Result |
|---|---|
| Frontend build | Successful |
| Frontend npm audit | 0 vulnerabilities |
| Backend npm audit | 0 vulnerabilities |

These are the results of the dependency audit at the time of testing.

## How I Used CodeZero

I used CodeZero during the development of this project. It helped me generate code, organize files and identify issues. I also tested the generated functionality manually.

### Activity 1 - Backend Development

I used CodeZero to create the backend using Node.js, Express.js and MongoDB.

It helped me create the task model, controllers, routes and database connection.

I verified the backend by testing the APIs using Postman. The CRUD operations worked successfully.

### Activity 2 - Frontend Development

I used CodeZero to develop the React frontend and connect it with the backend APIs.

It helped me create the dashboard, task forms, search and filter options.

I manually tested these features in the browser and verified that the task details were stored in MongoDB.

### Activity 3 - Code Organization

CodeZero helped me organize the frontend code into separate components, pages and API service files.

It also helped improve the dashboard layout and mobile sidebar.

I checked the navigation, task operations and responsive design after these changes.

### Activity 4 - Build and Debugging

CodeZero helped me check the frontend build and investigate a backend connectivity issue related to port 5000.

I independently checked the backend connection and tested the application.

I also ran the production build manually and confirmed that it was successful.

## What I Learned

By developing this project, I learned:

- How the frontend and backend communicate
- How to create and use REST APIs
- How to connect MongoDB with Node.js
- How to perform CRUD operations
- How to create reusable React components
- How to test APIs using Postman
- How to handle errors and validate user input
- How to identify and fix dependency issues
- How to use AI coding tools and verify their output

## Current Limitations

- Login and registration are not implemented.
- All tasks are stored in a common database.
- The application currently runs locally.
- Testing was performed manually.

## Future Improvements

- Add login and registration
- Add user-specific tasks
- Add task reminders
- Add automated testing
- Deploy the application to the cloud

## Developer

Name: Komalla Ruthwik

Qualification: B.Tech in Electronics and Communication Engineering

Graduation Year: 2025

Developed as part of the Frigga Cloud Software Developer Intern Assessment. 
