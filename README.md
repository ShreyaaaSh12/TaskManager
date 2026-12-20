TaskManager — Team Task Management Application
A full-stack task management application built with the MERN stack. TaskManager provides a single workspace to organize work, track progress, and review task activity through a dashboard and dedicated task views.

Repository: https://github.com/ShreyaaaSh12/TaskManager

1. Problem Statement
When work is spread across informal notes and disconnected task lists, it becomes difficult to see what needs attention, what is in progress, and what has been completed. TaskManager brings task information into one application, with status-based organization and a dashboard for a quick overview.
2. Features and User Workflows
Authentication and profiles
- User registration and login.
- Cookie-based authentication flow with protected application routes.
- Profile information and change-password interfaces.
- Role-aware UI for administrator actions.
Task management
- Dashboard overview of task counts and task information.
- Board View, organized into To Do, In Progress, and Completed columns.
- List View for a tabular view of tasks.
- Task priority levels and task details.
- Task activity history and subtasks.
- Team/user references on tasks.
- Dedicated views for task statuses and trashed tasks.
Dashboard and interface
- Summary cards and a chart showing task distribution.
- Sidebar navigation between the main task views.
- Responsive React interface.
Workflow: A user signs in, reviews the dashboard, opens Board View or List View, and works with task records. Task status and priority provide a quick way to understand the current state of work.
3. Technology Stack
Layer	Technologies
Frontend	React, Vite, JavaScript, Tailwind CSS
State management	Redux Toolkit
API/data fetching	RTK Query
Charts	Recharts
Backend	Node.js, Express.js
Database	MongoDB, Mongoose, MongoDB Atlas
Authentication	JWT stored in an HTTP-only cookie; bcrypt password hashing
AI development assistant	Code0 VS Code extension (frigga.code0)
4. Architecture and Folder Structure
The application follows a client-server architecture. The React frontend communicates with the Express REST API. The backend applies authentication/authorization middleware, runs controller logic, and reads or writes MongoDB documents through Mongoose models.
TaskManager/
├── backend/
│   ├── config/             # Database/configuration
│   ├── controllers/        # Request handling and business logic
│   ├── middleware/         # Authentication and authorization
│   ├── models/             # Mongoose schemas (User, Task, etc.)
│   ├── routes/             # Express API routes
│   ├── utils/              # Shared backend utilities
│   ├── index.js            # Backend entry point
│   └── .env                # Local secrets (not committed)
│
├── frontend/
│   └── TaskManager/
│       ├── public/
│       ├── src/
│       │   ├── components/ # Reusable UI and task components
│       │   ├── pages/      # Application pages/views
│       │   └── redux/      # Redux store, slices and RTK Query APIs
│       ├── .env            # Frontend environment variables
│       └── package.json
│
└── README.md
The folder names above describe the intended local project layout. Keep this structure in sync with the folders actually committed to the public repository.
Request and data flow
1. A user interacts with a React page or component.
2. The component calls an RTK Query endpoint or dispatches a Redux action.
3. RTK Query sends the HTTP request to the Express API and includes credentials for cookie-based authentication.
4. Express routes pass the request through the relevant middleware and controller.
5. Controllers validate/process the request and use Mongoose models to access MongoDB.
6. The API response is returned to the frontend, where RTK Query/Redux updates the application state and UI.
Authentication flow
1. The login form submits credentials through the frontend authentication API.
2. The backend looks up the user and compares the submitted password with the stored password hash.
3. On successful authentication, the backend creates a JWT and sets it in an HTTP-only cookie.
4. The frontend stores the returned user information in its authentication state.
5. Subsequent API requests include credentials; protected backend middleware verifies the token before allowing access.
5. Installation and Setup
Prerequisites
- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git
Clone the repository
git clone https://github.com/ShreyaaaSh12/TaskManager.git
cd TaskManager
Backend setup
cd backend
npm install
Create backend/.env locally. Use the variable names expected by the backend configuration; the typical setup for this project is:
PORT=8800
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
NODE_ENV=development
Do not commit .env or paste real credentials into the README. Ensure the MongoDB Atlas network access rules allow your development machine to connect.

Start the backend:
npm run dev
The backend is configured to listen on port 8800 in the local development setup.
Frontend setup
Open a second terminal:
cd frontend/TaskManager
npm install
Create frontend/TaskManager/.env:
VITE_APP_BASE_URL=http://localhost:8800
Start the frontend:
npm run dev
Vite prints the local frontend URL in the terminal (commonly http://localhost:5173). Open that URL in your browser.
6. How to Run Locally
1. Start MongoDB Atlas/local MongoDB and confirm the backend environment variables are configured.
2. Start the backend from the backend directory using npm run dev.
3. Start the frontend from frontend/TaskManager using npm run dev.
4. Open the Vite URL shown in the terminal.
5. Register a user or sign in with an existing account.
The backend and frontend must both be running for authenticated, database-backed workflows to work.
7. Screenshots
The screenshots below were captured from the local application during development. Add the image files to docs/screenshots/ in the repository using the filenames shown here.
Sign in

Dashboard and task summary

List View

Board View

Task details and activity

Profile and password interfaces

8. AI Development Experience — Code0
The required Code0 VS Code extension (frigga.code0) was used as a development assistant. It was used to inspect existing code, trace frontend/backend flows, identify likely defects, and review security/input-validation risks. Code0 was treated as a reviewer, not as an authority: its suggestions were checked against the project files and application behavior before being considered.
Code0 tasks, manual verification, and outcomes
Task 1 — Map the MERN architecture and login flow
- How Code0 helped: Traced the React login component, RTK Query authentication mutation, Redux authentication state, Express login controller, user model/password comparison, JWT utility, cookie creation, and authentication middleware. It identified the key files involved and summarized the request sequence.
- What I manually verified: Checked the referenced frontend and backend files and compared the described request flow with the local application. A successful login and navigation to the dashboard were observed during local testing.
- Outcome: Produced an understandable end-to-end map of the login flow and clarified the responsibilities of Redux, RTK Query, Express middleware/controllers, and MongoDB.
- Evidence: docs/screenshots/code0-login-flow.png
- Limitation: The Code0 response was a code-reading explanation; it was not a formal security audit or automated authentication test.
Task 2 — Debug the Board View “+” / Add Task interaction
- How Code0 helped: Traced the TaskTitle component to its parent Tasks.jsx and the AddTask modal. It identified a lowercase onclick reference where the component should use a defined callback, and found that the parent was not passing an onClick callback to TaskTitle.
- What I manually verified: Inspected the component props and the parent-owned open/setOpen state, and checked that AddTask receives those state props. The investigation showed that opening the modal is a frontend state/prop issue; the create-task API is only involved after form submission.
- Outcome: Code0 proposed a minimal correction: accept an onClick prop in TaskTitle, use onClick consistently, and pass a callback from Tasks.jsx that updates the modal state.
- Evidence: docs/screenshots/code0-add-task-analysis.png and docs/screenshots/code0-add-task-recommendation.png
- Limitation / status: The proposed change must be tested in the running app after it is applied. Do not treat the button as fixed until the modal opens and a task can be submitted successfully. The plus action should also respect the same role restrictions as the administrator-only Create Task action.
Task 3 — Review security and input-validation risks
- How Code0 helped: Reviewed authentication/registration, task creation, profile/password operations, and route access. It flagged potential risks including public registration accepting administrator-related fields, weak password-policy enforcement, missing server-side validation in task creation, and authorization boundaries that need closer review.
- What I manually verified: Located the reported controller and route sections in the project and checked whether the concerns related to actual request-handling code. The findings were treated as items for manual review rather than assumed to be confirmed vulnerabilities.
- Outcome: Created a prioritized security checklist, with restricting administrator creation and adding server-side validation as high-priority work before public deployment.
- Evidence: docs/screenshots/code0-security-review.png
- Limitation / status: These findings are not represented as fixed. Re-test the relevant routes and authorization rules after implementing changes. Code0's review is not a substitute for penetration testing or a full security audit.
Task 4 — Review frontend/backend API consistency
- How Code0 helped: Compared frontend RTK Query endpoint definitions with backend Express route/controller behavior to look for mismatched paths, HTTP methods, request payloads, response expectations, and credential handling.
- What I manually verified: Cross-checked the endpoint definitions and route declarations in the source code and used the local application flows as a sanity check.
- Outcome: Helped create a focused list of API integration points to verify without replacing the existing Redux Toolkit/RTK Query architecture.
- Limitation: A static comparison cannot prove every endpoint works for every role or edge case. Each important endpoint still needs request-level testing.
Overall Code0 usage
Code0 accelerated code navigation and helped turn unfamiliar cross-layer behavior into concrete files and checks. I retained responsibility for reviewing the suggestions, understanding the relevant code, and deciding which changes to apply. The main limitation is that AI-generated analysis can be incomplete or mistaken; runtime tests and source inspection remain necessary.
9. Testing and Verification
Manually observed during local development
- Backend connected to the configured MongoDB database and started on port 8800 during a local run.
- Frontend loaded in the browser and the login screen was displayed.
- Successful login and dashboard navigation were observed.
- Dashboard summary/chart displayed task counts for the task records present in the development database.
- Board View and List View rendered task records.
- Status-specific task views and task details/activity screens were opened.
- Profile and change-password interfaces were displayed.
Still requiring explicit verification
- Complete create, edit, delete, trash/restore, and task reassignment workflows end-to-end.
- Add Task modal opening from every relevant entry point and successful form submission.
- Server-side validation for invalid/missing task fields and malformed IDs.
- Role-based access checks using both administrator and regular-user accounts.
- Notification and settings interactions.
- Password-change success/failure cases and session behavior.
- Automated test coverage and production deployment behavior.
No automated test-suite pass rate is claimed in this README. Add test commands and results here only after running them against the current committed code.
10. Known Limitations and Next Steps
- Complete and verify all task CRUD and role-based workflows.
- Enforce administrator creation through a protected setup/invitation mechanism rather than trusting public registration input.
- Add/confirm server-side validation for all mutating API endpoints.
- Review password policy, login rate limiting, cookie settings, and authorization checks before deployment.
- Verify notification/settings actions and add automated tests for critical API paths.
- Deploy the frontend and backend and document the live URL when available.
11. Author
Shreya Shende
Computer Engineering Student
GitHub: ShreyaaaSh12