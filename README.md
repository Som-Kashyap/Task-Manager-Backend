# Task Manager Backend

A RESTful Task Management API built using **Node.js, Express.js, and MongoDB**. The application provides user authentication, account management, and task operations with JWT-based authentication and ownership authorization.

## Features

### Authentication & Authorization
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Access and refresh token support.
- Token verification through authentication middleware.
- Token version checks for authentication validity.

### User Management
- Retrieve authenticated user details.
- Update user information.
- Change account password.

### Task Management
- Create tasks.
- Retrieve tasks.
- View individual tasks.
- Update existing tasks.
- Delete tasks.
- User-specific task ownership checks.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| JWT | Authentication |
| bcrypt | Password hashing |
| dotenv | Environment configuration |
| Postman | API testing |

## Project Structure

```text
Task-Manager-Backend/
│
├── Controllers/
│   ├── userController.js
│   └── taskController.js
│
├── Middlewares/
│   └── authMiddleware.js
│
├── Models/
│   ├── userModel.js
│   └── taskModel.js
│
├── Routes/
│   ├── userRoutes.js
│   └── taskRoutes.js
│
├── Database/
│   └── db.js
│
├── .env.example
├── .gitignore
├── package.json
└── main.js
```

*Adjust directory and filename references to match the final repository.*

## Installation & Setup

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd Task-Manager-Backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
```

### 4. Start MongoDB

Ensure your MongoDB instance is running and the connection string is configured correctly.

### 5. Run the application

```bash
npm start
```

The server will run at:

```text
http://localhost:3000
```

## API Endpoints

### User Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/user/signup` | Register a new user |
| POST | `/user/login` | Authenticate user |
| GET | `/user/me` | Get authenticated user |
| PATCH | `/user/me` | Update user details |
| PATCH | `/user/password` | Change password |

### Task Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Retrieve tasks |
| GET | `/tasks/:id` | Retrieve an individual task |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

*All protected endpoints require a valid access token in the Authorization header.*

```http
Authorization: Bearer <access_token>
```

## Security

- Passwords are hashed before being stored.
- Protected routes use JWT verification middleware.
- Token version checks help invalidate outdated authentication tokens.
- Task ownership is checked to prevent users from accessing or modifying another user's tasks.
- Sensitive configuration values are stored in environment variables.

## Testing

API endpoints can be tested using Postman.

Test coverage should include:
- Successful and unsuccessful authentication.
- Missing or invalid access tokens.
- Invalid request parameters.
- Task ownership authorization.
- Non-existent task IDs.
- CRUD operations and database responses.

## Future Improvements

- Automated testing using Jest or Vitest.
- Improved request validation.
- Centralized error-handling middleware.
- Complete refresh-token rotation and revocation lifecycle.
- Pagination, filtering and sorting.
- API documentation using Swagger.
- Deployment and production monitoring.

## Author

Developed as a backend engineering project to explore REST API development, database integration, authentication, authorization, and server-side application architecture.