# 📝 Task Manager – MERN Stack Application

A full-stack **Task Manager Application** built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). This application helps users organize and manage their daily tasks with an intuitive and user-friendly interface.

## 🚀 Features

- **Add Tasks:** Create new tasks with a title and description.
- **View Tasks:** Display all available tasks.
- **Edit Tasks:** Update existing task details.
- **Delete Tasks:** Remove tasks that are no longer needed.
- **Mark as Completed:** Track completed and pending tasks.
- **Search Tasks:** Search tasks using keywords.
- **Filter Tasks:** Filter tasks based on their status:
  - All Tasks
  - Completed Tasks
  - Pending Tasks
- **Database Integration:** Store and retrieve tasks using MongoDB.
- **RESTful API:** Perform CRUD operations through Express.js APIs.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 | Structure |
| CSS3 | Styling and UI |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
Task-Manager/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── FilterBar.jsx
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/Task-Manager.git
```

### 2. Navigate to the Project Directory

```bash
cd Task-Manager
```

### 3. Setup Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

The application will run on the local development URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🔗 API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Fetch all tasks |
| GET | `/:id` | Fetch a task by ID |
| POST | `/` | Create a new task |
| PUT | `/:id` | Update an existing task |
| DELETE | `/:id` | Delete a task |

## 📸 Screenshots

Add screenshots of your application here to showcase its interface and functionality.

```md
![Task Manager Dashboard](screenshots/dashboard.png)
```

## 🎯 Learning Outcomes

Through this project, I explored and practised:

- Building reusable React components.
- Managing application state using React Hooks (`useState` and `useEffect`).
- Understanding props and component communication.
- Creating RESTful APIs using Node.js and Express.js.
- Implementing CRUD operations.
- Connecting a React frontend with a backend API.
- Performing database operations using MongoDB and Mongoose.
- Organizing a full-stack project using a modular folder structure.

## 🔮 Future Enhancements

- User authentication and authorization.
- User-specific task management.
- Task deadlines and priority levels.
- Due-date reminders.
- Improved responsive design.

## 👩‍💻 Author

**Lavanshi Sharma**

B.Tech – Computer Science and Engineering

Interested in Web Development and Full-Stack Development.

---

⭐ If you find this project useful, consider giving it a star!