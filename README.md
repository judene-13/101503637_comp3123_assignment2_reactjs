
# EmployeeHub - Employee Management System

## COMP3123 - Full Stack Development
Assignment 2

Name: Judene Brown  
Student ID: 101503637  
George Brown Polytechnic

## About My Project

EmployeeHub is a full-stack Employee Management System built using the MERN stack.

For this assignment, I continued working on the backend I developed in Assignment 1 and expanded it into a complete web application using React.

The main purpose of this application is to allow users to create an account, log in and manage their own employees. Users can add, view, update, delete and search for employees. They can also upload and replace employee profile pictures.

I wanted the application to be simple to navigate while still having a modern and professional appearance. I decided to use a soft pastel colour palette instead of a traditional corporate design.

Throughout development, I used GitHub to track my changes and committed different functionalities as I worked on them.

## Technologies Used

### Frontend

- ReactJS
- Vite
- React Router DOM
- Axios
- Context API
- Custom CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Helmet
- CORS
- Multer
- Express Validator
- Express Rate Limit
- Morgan

### Other Tools

- Docker Desktop
- Docker Compose
- Mongo Express
- Nginx
- Postman
- Visual Studio Code
- Git and GitHub

## Application Features

- User registration
- Login using an email or username
- JWT authentication
- Protected routes
- Employee dashboard
- Add, view, update and delete employees
- Search by department or position
- Profile picture upload and preview
- Profile picture replacement
- Employee ownership and access control
- Form validation
- Error and success messages
- Loading and empty states
- Responsive design
- Logout functionality
- Application logging
- Backend health check
- Docker deployment

## Application Architecture

The application is divided into three main parts: the frontend, backend and database.

    React Frontend
          |
          | Axios HTTP Requests
          | JWT Authentication
          |
    Express Backend
          |
          | Mongoose
          |
    MongoDB Database

The frontend is responsible for displaying information and allowing users to interact with the application.

Axios is used to send requests from React to the Express backend.

The backend handles authentication, validation, employee management and communication with MongoDB.

The React frontend never connects directly to MongoDB. All application database operations are handled by the backend.

## Project Structure

    101503637_comp3123_assignment2_reactjs/
    ├── backend/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── validators/
    │   ├── utils/
    │   ├── uploads/
    │   ├── logs/
    │   ├── Dockerfile
    │   ├── .dockerignore
    │   ├── .env.example
    │   ├── package.json
    │   └── server.js
    ├── frontend/
    │   ├── src/
    │   │   ├── api/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── pages/
    │   │   ├── styles/
    │   │   ├── utils/
    │   │   ├── App.jsx
    │   │   └── main.jsx
    │   ├── Dockerfile
    │   ├── .dockerignore
    │   ├── nginx.conf
    │   ├── .env.example
    │   └── package.json
    ├── postman/
    ├── screenshots/
    ├── docker-compose.yml
    ├── setup-compose-env.cjs
    ├── .env.example
    ├── .gitignore
    └── README.md

## Installation and Setup

### Step 1: Clone the Repository

    git clone https://github.com/judene-13/101503637_comp3123_assignment2_reactjs.git

    cd 101503637_comp3123_assignment2_reactjs

### Step 2: Configure the Environment

Make sure Docker Desktop and Node.js are installed.

Run the following command from the main project folder:

    node setup-compose-env.cjs

This creates the environment file and generates the required passwords and JWT secret.

I included an .env.example file so the application can be configured without sharing actual credentials.

### Step 3: Start the Application

    docker compose up --build -d

To check the status of the containers:

    docker compose ps

### Step 4: Open the Application

Frontend:

    http://localhost:3000

Backend:

    http://localhost:5000

Health Check:

    http://localhost:5000/health

Mongo Express:

    http://localhost:8081

The Mongo Express login information can be found in the generated root .env file.

### Stop the Application

    docker compose down

The application uses named volumes, so employee records, profile pictures and logs are preserved when the containers are stopped.

## Running Without Docker Compose

The application can also be started manually.

Make sure MongoDB is running before starting the backend.

Create a backend .env file using the provided .env.example file and configure the MongoDB connection and JWT secret.

### Backend

    cd backend
    npm install
    npm start

### Frontend

Open another terminal.

    cd frontend
    npm install

Create the frontend .env file using .env.example.

    npm run dev

The backend runs on port 5000, and the frontend runs on port 3000.

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| PORT | Port used by the Express server |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Used to sign and verify JWTs |
| CORS_ORIGIN | Allowed frontend address |

### Frontend

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API address used by Axios |

### Docker Compose

| Variable | Description |
|---|---|
| MONGO_USERNAME | MongoDB administrator username |
| MONGO_PASSWORD | MongoDB administrator password |
| MONGO_EXPRESS_USERNAME | Mongo Express username |
| MONGO_EXPRESS_PASSWORD | Mongo Express password |
| JWT_SECRET | Secret used for authentication |
| CORS_ORIGIN | Allowed frontend address |
| VITE_API_URL | Backend API address |

The database used for this assignment is:

    comp3123_assignment2

Actual environment files are excluded from GitHub to prevent sensitive information from being exposed.

## API Endpoints

Base URL:

    http://localhost:5000/api/v1

### User Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| POST | /user/signup | Create a user account | 201 |
| POST | /user/login | Authenticate a user | 200 |

### Employee Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | /emp/employees | Get all owned employees | 200 |
| POST | /emp/employees | Add an employee | 201 |
| GET | /emp/employees/:eid | View an employee | 200 |
| PUT | /emp/employees/:eid | Update an employee | 200 |
| DELETE | /emp/employees?eid=xxx | Delete an employee | 204 |
| GET | /emp/employees/search | Search employees | 200 |

All employee endpoints require a valid JWT.

## Authentication

For authentication, I used JSON Web Tokens.

When a user registers, their password is hashed using bcryptjs before it is stored in MongoDB.

When the user logs in successfully, the backend generates a JWT and returns it to the frontend.

The frontend stores the token in localStorage so the user can remain logged in after refreshing the page.

I also used the React Context API to manage authentication throughout the application.

Axios automatically attaches the token to protected requests using an interceptor.

    Authorization: Bearer <jwt>

The backend verifies the token before allowing the user to access any employee information.

If a protected request returns a 401 error because the token is invalid or expired, the frontend clears the token and redirects the user to the login page.

When the user logs out, the token is removed from localStorage.

## Employee Ownership

One of the most important parts of this assignment was making sure users could only access their own employees.

Each employee document contains a user field that references the account that owns that employee.

When a user creates an employee, the backend gets the user ID from the authenticated account instead of accepting an ownership ID from the frontend.

For viewing, updating, deleting and searching, the backend checks the employee's ownership.

This means that even if someone knows another employee's ID, they cannot use the employee API to access or modify that record.

The frontend protected routes improve the user experience, but the actual security checks are performed on the backend.

## Employee Search

I added a search endpoint that allows users to search their employees by department, position or both.

For example:

Search by department:

    GET /api/v1/emp/employees/search?department=Engineering

Search by position:

    GET /api/v1/emp/employees/search?position=Developer

Search using both fields:

    GET /api/v1/emp/employees/search?department=Engineering&position=Developer

The search is case-insensitive and supports partial matching.

For example, searching for "eng" can return employees in the Engineering department.

When both fields are entered, the employee must match both conditions.

The search is performed on the backend instead of filtering the entire employee list in React.

I also added validation and escaped regular expression characters before performing the database query.

Employee ownership is checked during every search.

If no employees match, the backend returns HTTP 200 with an empty employees array inside the response object.

The frontend also includes a Clear button that returns the user to their full employee list.

## Profile Picture Upload

I used Multer to implement employee profile picture uploads.

Users can select a picture when adding or editing an employee. They can also preview the picture before submitting the form.

The application accepts:

- JPEG
- PNG
- WebP

The maximum file size is 2 MB.

Both the frontend and backend perform file validation. The backend also checks image file signatures.

Files that do not meet the requirements are rejected.

Employee creation and update requests use FormData to send the employee information and selected picture.

The file field is named:

    profile_picture

Instead of storing the entire image in MongoDB, I store the image in the backend uploads directory and save its path in the employee document.

Each uploaded image receives a unique filename generated using a random UUID.

When an employee's profile picture is replaced, the previous image is removed where possible.

When an employee is deleted, the associated profile picture is also removed where possible.

If an employee does not have a profile picture, their initials are displayed instead.

## Frontend Routes

| Route | Screen | Access |
|---|---|---|
| /login | Login | Public |
| /signup | Signup | Public |
| /employees | Employee Dashboard | Protected |
| /employees/add | Add Employee | Protected |
| /employees/:id | Employee Details | Protected |
| /employees/:id/edit | Edit Employee | Protected |
| Unknown URL | Not Found | Public |

I used React Router to manage navigation between pages.

The protected route component checks whether the user has an authenticated session before displaying protected pages.

If the user is not logged in, they are redirected to the login page.

I separated the API requests, components, pages, styles and authentication context into different folders to keep the frontend organized.

I also created a reusable EmployeeForm component for adding and editing employees to avoid repeating the same form code.

## User Interface

For the user interface, I wanted something modern, clean and different from a traditional employee management dashboard.

I used custom CSS with the following soft pastel colours:

| Colour | Hex Code |
|---|---|
| Mint Green | #7DDCC5 |
| Lime Green | #CDE69D |
| Soft Yellow | #FFE099 |
| Coral | #F78C7B |
| Lavender | #C5A5D0 |

The application uses rounded cards, simple navigation, profile pictures and a consistent colour scheme.

I also included responsive layouts so the application can be used on smaller screens.

The dashboard displays employee information, department counts, search controls and actions for viewing, editing and deleting employees.

## Security

Security was carried over from Assignment 1 and extended to support the new frontend functionality.

The main security features include:

- Password hashing using bcryptjs
- JWT authentication
- Employee ownership checks
- Protected frontend routes
- Server-side input validation
- Helmet security headers
- API rate limiting
- Login and signup rate limiting
- CORS configuration
- File type and size validation
- Safe image filenames
- Environment variables for secrets

CORS is configured to allow requests from the frontend origin.

    http://localhost:3000

The application does not use a wildcard CORS origin.

The backend also configures Helmet so uploaded profile pictures can be displayed by the frontend.

MongoDB is not exposed directly to the host when running through Docker Compose.

Mongo Express is available locally for database administration and requires authentication.

## Error Handling

I included error handling so the application can display understandable messages instead of technical errors.

| Status Code | Description |
|---|---|
| 400 | Invalid input or file upload |
| 401 | Invalid credentials or authentication |
| 403 | Access forbidden, where applicable |
| 404 | Employee or route not found |
| 409 | Account already exists |
| 429 | Too many requests |
| 500 | Internal server error |

The frontend also handles network failures, loading states and empty employee lists.

For example, if the backend is unavailable, the user receives a message explaining that the application cannot connect to the server.

When an employee is deleted, the user is asked to confirm the action before the request is sent to the backend.

## Logging

The backend maintains local application logs in the logs directory.

Logging helps with identifying errors and monitoring requests made to the backend.

Sensitive information such as passwords, JWT secrets and full authentication tokens should not be included in the logs.

When using Docker Compose, logs are stored in a named volume so they can be preserved when containers are recreated.

To check the logs directory:

    docker compose exec backend ls -la logs

## Health Check

The backend includes a health-check endpoint that checks whether the application and database connection are available.

    GET http://localhost:5000/health

Example response:

    {
        "status": "OK",
        "message": "Employee Management API is running",
        "database": "Connected"
    }

The health endpoint is also used by Docker Compose to check the backend service.

## Docker Deployment

For deployment, I decided to use Docker Compose instead of deploying the frontend and backend separately to cloud platforms.

Docker Compose makes it easier to start the complete application using one command.

The project contains four services:

| Service | Purpose |
|---|---|
| mongo | MongoDB database |
| mongo-express | Database administration |
| backend | Express REST API |
| frontend | React application served using Nginx |

The backend connects to MongoDB using the Compose service name instead of localhost.

The frontend communicates with the backend through HTTP requests.

I also configured three named volumes:

- mongo-data
- employee-uploads
- backend-logs

These volumes preserve employee records, uploaded pictures and application logs.

The entire application can be started using:

    docker compose up --build

## Testing

I included a Postman collection to test the backend endpoints.

The collection can be found in the postman folder.

    postman/101503637_COMP3123_Assignment2.postman_collection.json

To run the tests:

1. Start the backend and MongoDB.
2. Open Postman.
3. Import the collection.
4. Open the Collection Runner.
5. Run the available requests.
6. Review the response status codes and test results.

The main testing scenarios for this assignment are:

- Successful registration
- Successful login
- Invalid login credentials
- Duplicate user registration
- Employee creation
- Employee retrieval
- Employee update
- Employee deletion
- Department and position search
- Invalid search requests
- Unauthorized requests
- Employee ownership
- Profile picture uploads
- Invalid file types
- Oversized files
- Rate limiting
- Health check

## Two-User Authorization Testing

The purpose of this test is to make sure employee information is separated between different user accounts.

The testing process involves creating two accounts and adding different employees to each account.

User A should only be able to view, search, update and delete employees belonging to User A.

User B should only be able to perform these actions on employees belonging to User B.

Attempting to access another user's employee through a manually entered URL or API request should return an error.

This demonstrates that employee ownership is enforced by the backend and not just by hiding information in the frontend.

## Screenshots

Application screenshots and testing evidence are stored in the screenshots folder as they are captured.

The screenshots are intended to demonstrate:

- Signup and login
- Form validation
- Employee dashboard
- Add employee
- Employee details
- Edit employee
- Delete employee
- Employee search
- Profile picture upload
- File validation
- Protected routes
- Logout
- Two-user authorization
- MongoDB collections
- Docker services
- Backend health check
- Application logs
- Postman testing

## Challenges During Development

One challenge I experienced was configuring Docker Desktop and getting MongoDB to run correctly.

I also had an issue with the frontend connecting to the backend. This helped me understand why the correct API address, CORS configuration and running backend service are important.

Another challenge was integrating the existing Assignment 1 backend into the new repository. Initially, Git treated the backend folder as an embedded repository, which I corrected before continuing development.

Working through these issues helped me better understand how different parts of a full-stack application depend on each other.

## What I Learned

This assignment helped me understand how a complete MERN application works beyond creating individual API endpoints.

I gained more experience connecting React to an Express backend using Axios, managing authentication with JWTs and implementing protected routes.

I also learned more about employee ownership, file uploads, database connections, environment variables and running multiple services through Docker Compose.

I found that organizing the project into separate components, controllers, routes and utilities made the code easier to understand and maintain.

Using GitHub throughout development also helped me keep track of my progress instead of committing the entire application at the end.

## Known Limitations

The application uses localStorage to store JWTs. Although this allows the session to remain active after refreshing the page, it can expose tokens if the application has an XSS vulnerability.

For a production application, I would consider using secure HttpOnly cookies with appropriate CSRF protection.

Profile pictures are currently stored locally using Docker volumes instead of a cloud storage service.

The backend checks image signatures, but does not fully decode and re-encode uploaded images.

Static profile picture URLs are not individually authenticated, although employee records and picture modifications require authentication.

The application is designed primarily for local development and evaluation.

In the future, I would also like to implement additional features such as pagination, sorting, employee analytics and improved accessibility.

## AI Usage

Generative AI was used during this assignment to assist with code development, debugging, understanding technical concepts, user interface styling, Docker configuration, testing and documentation.

The required AI Usage Declaration is submitted separately according to the course requirements.

## GitHub Repository

https://github.com/judene-13/101503637_comp3123_assignment2_reactjs

## Author
Judene Brown