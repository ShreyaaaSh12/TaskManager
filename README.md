# TaskManager — Task Management Application

A full-stack task management application built using the MERN stack. TaskManager provides a workspace to organize tasks, track progress, and review task activity through a dashboard and dedicated task views.

**Repository:** https://github.com/ShreyaaaSh12/TaskManager  

## 1. Problem Statement

When work is spread across informal notes and disconnected task lists, it becomes difficult to track priorities, ongoing work, and completed tasks.

TaskManager brings task information into one application with status-based organization, task details, and a dashboard for a quick overview.

## 2. Features

### Authentication and Profiles
- User registration and login.
- Cookie-based authentication.
- Protected application routes.
- Profile information and change-password interfaces.
- Role-aware administrator actions.

### Task Management
- Dashboard with task summaries.
- Board View with To Do, In Progress, and Completed columns.
- List View for a tabular overview.
- Task priorities and details.
- Task activity history and subtasks.
- Team/user references on tasks.
- Dedicated status and trashed-task views.

### Dashboard and Interface
- Summary cards and task distribution chart.
- Sidebar navigation.
- Responsive React interface.

### Typical Workflow
1. Sign in to the application.
2. Review the dashboard.
3. Open Board View or List View.
4. View and manage task information.
5. Track work using task status and priority.

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript |
| Styling | Tailwind CSS |
| State Management | Redux Toolkit |
| API Handling | RTK Query |
| Charts | Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose, MongoDB Atlas |
| Authentication | JWT, HTTP-only cookies, bcrypt |
| AI Development Assistant | Code0 VS Code Extension (`frigga.code0`) |

## 4. Architecture

TaskManager follows a client-server architecture.

- The React frontend handles the user interface.
- Redux Toolkit manages application state.
- RTK Query handles API communication.
- Express.js provides REST API endpoints.
- Authentication and authorization middleware protect backend routes.
- Controllers process requests and interact with MongoDB through Mongoose models.


### Folder Structure

```text
TaskManager/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   └── TaskManager/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   └── redux/
│       │   └── utils/
│       │   
│       └── package.json
│
├── docs/
│   └── screenshots/
│       ├── code01.png
│       ├── code01.1.png
│       ├── code02.png
│       ├── code02.1.png
│       └── code03.png
│
├── .gitignore
└── README.md
```

### Request Flow

1. A user interacts with a React component.
2. The component calls an RTK Query endpoint or dispatches a Redux action.
3. RTK Query sends an HTTP request to the Express API.
4. Express routes pass requests through the relevant middleware and controllers.
5. Controllers use Mongoose models to access MongoDB.
6. The API response updates the frontend through RTK Query and Redux.


## 5. Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### Clone the Repository

```bash
git clone https://github.com/ShreyaaaSh12/TaskManager.git
cd TaskManager
```

### Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=8800
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

The backend server will run on port `8800`.

### Frontend Setup

Open a **second terminal** in VS Code and navigate to the frontend directory:

```bash
cd frontend/TaskManager
npm install
```

Create a `.env` file inside the `frontend/TaskManager` folder:

```env
VITE_APP_BASE_URL=http://localhost:8800
```

Start the frontend development server:

```bash
npm run dev
```

Vite will display a local URL in the terminal (usually `http://localhost:5173`).

Open that URL in your browser to access TaskManager.

### Important

- Make sure MongoDB is running and the connection string is correctly configured.
- Both the backend and frontend servers must be running.
- Never commit `.env` files or expose database credentials and secret keys.


## 6. Running the Application

1. Configure MongoDB and the backend environment variables.
2. Start the backend from the `backend` directory.
3. Start the frontend from `frontend/TaskManager`.
4. Open the Vite URL in your browser.
5. Register a user or sign in with an existing account.

Both frontend and backend must be running for database-backed workflows to work.

## 7. Screenshots

### Login
![Login Screen](docs/login.png)

### Dashboard
![Dashboard](docs/Dashboard.png)
![Dashboard](docs/Dashboard2.png)

### List View
![List View](docs/ListView.png)

### Board View
![Board View](docs/BoardView.png)

### Task Details
![Task Details](docs/TaskDetails1.png)
![Task Details](docs/TaskDetails2.png)
![Task Details](docs/TaskDetails3.png)

### Profile
![Profile](docs/Profile1.png)
![Profile](docs/Profile2.png)

## 8. AI Development Experience — Code0

The required Code0 VS Code extension (`frigga.code0`) was used as a development assistant.

Code0 helped with code navigation, tracing frontend/backend flows, and identifying areas that needed debugging. Its suggestions were reviewed against the source code rather than accepted blindly.

### Task 1 — Understanding the MERN Architecture and Login Flow

- **How Code0 helped:** Traced the login component, RTK Query authentication mutation, Redux authentication state, Express login controller, user model, JWT utility, and authentication middleware.
- **Manual verification:** Inspected the referenced files and compared the described flow with the local application. Successful login and dashboard navigation were observed.
- **Outcome:** Improved understanding of how authentication works across the frontend and backend.
- **Evidence:**
![Code0 Architecture Review](docs/Code01.png)
![Code0 Login Flow](docs/Code01.1.png)

### Task 2 — Reviewing Frontend and Backend API Consistency

- **How Code0 helped:** Compared frontend RTK Query endpoint definitions with backend Express routes, including paths, HTTP methods, request payloads, response expectations, and credential handling.
- **Manual verification:** Cross-checked the endpoint definitions and backend route declarations in the source code.
- **Outcome:** Helped identify important API integration points to verify while retaining the existing Redux Toolkit and RTK Query architecture.
- **Limitation:** A static code review does not prove that every endpoint works for every role or edge case.
- **Evidence:** 
![Code0 API Review](docs/Code02.png)
![Code0 API Review Details](docs/Code02.1.png)

### Task 3 — Debugging the Board View Add Task Interaction

- **How Code0 helped:** Traced the `TaskTitle` component, its parent `Tasks.jsx`, and the `AddTask` modal. It identified an incorrect lowercase `onclick` reference and a missing callback passed from the parent.
- **Manual verification:** Inspected the component props and the parent-owned modal state.
- **Outcome:** Code0 suggested accepting an `onClick` prop in `TaskTitle` and passing a callback from `Tasks.jsx` to open the modal.
- **Limitation:** The suggested fix must be tested in the running application after it is applied. The button should not be considered fixed until the modal opens and task submission works.
- **Evidence:**
![Code0 Add Task Analysis](docs/Code03.png)

### Overall Code0 Experience

Code0 helped accelerate code navigation and made it easier to understand unfamiliar parts of the project. I reviewed its suggestions and retained responsibility for understanding the code and deciding which changes to apply.

AI-generated suggestions can be incomplete or incorrect, so source-code inspection and runtime testing remain important.

## 9. Testing and Verification

### Manually Observed During Local Development

- Backend connected to the configured MongoDB database and started on port `8800`.
- Frontend loaded in the browser.
- Successful login and dashboard navigation were observed.
- Dashboard summary and chart displayed task information.
- Board View and List View rendered.
- Status-specific task views and task details/activity screens were opened.
- Profile and change-password interfaces were displayed.

### Still Requiring Explicit Verification

- Complete create, edit, delete, trash, and restore workflows.
- Add Task modal opening and successful form submission.
- Server-side validation for invalid task inputs.
- Role-based access using administrator and regular-user accounts.
- Notification and settings interactions.
- Password-change success and failure cases.
- Automated tests and production deployment.

No automated test-suite pass rate is claimed.

## 10. Known Limitations and Future Improvements

- Complete and verify all task management workflows.
- Strengthen server-side validation.
- Review role-based authorization and administrator account creation.
- Verify notification and settings functionality.
- Add automated tests for important API workflows.
- Deploy the application and add a live demo link.

## 11. Author

**Shreya Shende**  
Computer Engineering Student  
GitHub: https://github.com/ShreyaaaSh12