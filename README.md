# ✅ Adro Task Manager

A smart **MERN stack task management system** that helps users create, organize, prioritize, and track tasks with an AI-powered task breakdown feature.

The application combines traditional task management with **OpenRouter AI** to automatically generate practical subtasks for larger tasks.

---

# 🌐 Live Deployment

### 🔗 Live Demo

🚀 **[View Adro Task Manager on Render](https://adro-task-manager.onrender.com)**

---

# 🎯 Project Overview

Adro Task Manager is designed to make task management more structured and productive.

Users can:

- Create, edit, and delete tasks
- Set priority, category, tags, and due dates
- Mark tasks as pending or completed
- Break tasks into AI-generated subtasks
- Select and track individual subtasks using checkboxes
- Automatically complete the main task when all subtasks are completed
- Search and filter tasks
- View task statistics through the dashboard
- Switch between light and dark mode
- Secure accounts using JWT authentication

---

# 🤖 AI Features

The application currently uses **OpenRouter AI** for intelligent task breakdown.

### AI Task Breakdown

A user can request an AI breakdown for a task. The AI generates **3–6 practical subtasks**, each with a priority:

```json
{
  "subtasks": [
    {
      "title": "Set up project structure",
      "priority": "high"
    },
    {
      "title": "Implement authentication",
      "priority": "high"
    }
  ]
}
````

Users can then select the generated subtasks they want to include in their task and track their progress individually.

---

# 🏗️ Architecture

```mermaid
flowchart TD

    User([User])

    Frontend[Frontend]

    Backend[Backend]

    Auth[Authentication]

    Validation[Validation]

    TaskServices[Task Management Services]

    AIServices[AI Services]

    DailyPlan["AI Daily Plan<br>(Not Stored in DB)"]

    Breakdown[AI Task Breakdown]

    Selection[User Selects Subtasks]

    DB[(Database)]

    User --> Frontend
    Frontend --> Backend

    Backend --> Auth
    Auth --> Validation

    Validation -.->|Invalid| Frontend
    Validation -->|Valid| DB
    Validation -->|Valid| TaskServices
    Validation -->|Valid| AIServices

    TaskServices --> DB

    AIServices --> DailyPlan
    AIServices --> Breakdown

    Breakdown --> Selection
    Selection --> TaskServices

    DailyPlan -.->|Temporary AI Result| Frontend
```

---

# 📁 Project Structure

```text
root/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── config/
│   ├── app.js
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── redux/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

# ⚙️ Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Redux Toolkit
* Lucide React
* React Hot Toast
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Zod Validation

### AI

* OpenRouter API
* LLM-powered task breakdown
* Structured JSON AI responses

---

# 🖼️ Screenshots

### Dashboard

<img width="1887" height="873" alt="Screenshot 2026-08-15 154728" src="https://github.com/user-attachments/assets/246337ef-a492-48d1-8995-ea329b7c5268" />

---
### Task Details & Subtasks

<img width="1888" height="868" alt="Screenshot 2026-08-15 154824" src="https://github.com/user-attachments/assets/f1bd54eb-5e86-4ba4-b343-f6494b5a0369" />

---
### AI Task Breakdown

<img width="1887" height="861" alt="Screenshot 2026-08-15 154919" src="https://github.com/user-attachments/assets/de5a8ecf-7ffd-4387-95e9-c1e1f837e547" />

---

# 🚀 Setup Instructions

## 1. Clone the Repository

```bash
git clone <https://github.com/ImaginationGod/Adro-Task-Manager>
cd adro-task-manager
```

---

## 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=your_openrouter_model
```

---

## 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Configure the frontend API URL in your environment variables if required:

```env
VITE_API_URL=http://localhost:5000/api
```

---

# 🔐 Authentication

The application uses **JWT-based authentication**.

Protected API routes require an authenticated user, ensuring that users can only access and modify their own tasks.

---

# 📊 Dashboard

The dashboard provides an overview of:

* Total tasks
* Completed tasks
* Pending tasks
* High-priority tasks
* Task status distribution
* Priority distribution
* Recent tasks

---

# 📝 Task Management

Each task can contain:

```text
Task
├── Title
├── Description
├── Status
├── Priority
├── Category
├── Tags
├── Due Date
└── Subtasks
    ├── Title
    ├── Priority
    └── Completed
```

Subtask completion is persisted in MongoDB, allowing progress to remain available after refreshing or revisiting the task.

---

# 🔮 Future Improvements

* AI Daily Task Planner
* Saved AI daily plans
* Calendar integration
* Task reminders and notifications
* Analytics and productivity insights
* Task history
* Drag-and-drop task organization

---

# 👨‍💻 Author

**Harsh Tripathi**

---
