# Task Manager Application

A full-stack Task Manager application that allows users to register, log in, and manage their daily tasks with priority levels and status tracking.

## Features

- **User Authentication:** Register and log in securely using email and password.
- **Task Management:** Create, view, update task status, and delete tasks.
- **Priority Management:** Categorize tasks as Low, Medium, or High priority.
- **Status Tracking:** Track tasks as Pending, In Progress, or Completed.
- **Due Dates:** Assign due dates to tasks.
- **Dashboard:** View total, completed, and pending task counts.
- **JWT Authentication:** Protect task-related API routes using JSON Web Tokens.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication & Security**
- JSON Web Token (JWT)
- bcryptjs
- dotenv

## Project Structure

```text
Task_Manager/
│
├── middleware/
│   └── auth.js
│
├── models/
│   ├── Task.js
│   └── User.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── routes/
│   ├── auth.js
│   └── tasks.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/jeyakiruthikad/Task_Manager_Application.git
```

### 2. Navigate to the Project Directory

```bash
cd Task_Manager_Application
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Replace the placeholder values with your MongoDB connection string and a secure JWT secret.

### 5. Start the Application

For normal execution:

```bash
npm start
```

For development:

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:5000
```

**Note:** The frontend JavaScript currently points to the deployed Railway API. To use your local backend, change the API constant in `public/script.js` to:

```javascript
const API = "http://localhost:5000/api";
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

### Task Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Task routes require JWT authentication.

## Environment Variables

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `PORT` | Server port (default: 5000) |

## Future Enhancements

- Edit task details through the user interface.
- Add task search and filtering.
- Implement task reminders and notifications.
- Improve dashboard analytics.

## Author

**Jeya Kiruthika D**

GitHub: [@jeyakiruthikad](https://github.com/jeyakiruthikad)
