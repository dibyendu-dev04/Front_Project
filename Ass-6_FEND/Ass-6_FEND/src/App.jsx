import { useState } from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import AddTask from "./pages/AddTask";
import TaskDetails from "./pages/TaskDetails";
import CompletedTasks from "./pages/CompletedTasks";

function App() {

  const [tasks, setTasks] = useState(() => {

    const savedTasks =
      localStorage.getItem("tasks");

    if (savedTasks) {
      return JSON.parse(savedTasks);
    }

    return [
      {
        id: 1,
        description:
          "Complete React Assignment",
        priority: "High",
        category: "College",
        dueDate: "2026-09-20",
        status: "Pending"
      },

      {
        id: 2,
        description:
          "Prepare presentation",
        priority: "Medium",
        category: "College",
        dueDate: "2026-09-22",
        status: "Pending"
      },

      {
        id: 3,
        description:
          "Submit project report",
        priority: "Low",
        category: "Project",
        dueDate: "2026-09-25",
        status: "Completed"
      }
    ];
  });


  // Save tasks to Local Storage

  const saveTasks = (updatedTasks) => {

    setTasks(updatedTasks);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updatedTasks)
    );
  };


  return (

    <>

      <Navbar />

      <Routes>

        {/* =========================
            ASSIGNMENT 7
            LOGIN
        ========================== */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* =========================
            ASSIGNMENT 6
            DASHBOARD
            PROTECTED BY ASSIGNMENT 7
        ========================== */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard tasks={tasks} />
            </ProtectedRoute>
          }
        />


        {/* TASKS */}

        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <Tasks
                tasks={tasks}
                saveTasks={saveTasks}
              />
            </ProtectedRoute>
          }
        />


        {/* ADD TASK */}

        <Route
          path="/add-task"
          element={
            <ProtectedRoute>
              <AddTask
                tasks={tasks}
                saveTasks={saveTasks}
              />
            </ProtectedRoute>
          }
        />


        {/* TASK DETAILS */}

        <Route
          path="/tasks/:id"
          element={
            <ProtectedRoute>
              <TaskDetails
                tasks={tasks}
                saveTasks={saveTasks}
              />
            </ProtectedRoute>
          }
        />


        {/* COMPLETED TASKS */}

        <Route
          path="/completed"
          element={
            <ProtectedRoute>
              <CompletedTasks
                tasks={tasks}
              />
            </ProtectedRoute>
          }
        />


        {/* DEFAULT */}

        <Route
          path="/"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />


        {/* WRONG URL */}

        <Route
          path="*"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />

      </Routes>

    </>
  );
}

export default App;