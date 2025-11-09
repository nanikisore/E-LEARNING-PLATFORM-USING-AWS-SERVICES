import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AdminDashboard from "../pages/Dashboard/AdminDashboard";
import InstructorDashboard from "../pages/Dashboard/InstructorDashboard";
import StudentDashboard from "../pages/Dashboard/StudentDashboard";
import ProtectedRoute from "../components/ProtectedRoute";
import RoleProtectedRoute from "../components/RoleProtectedRoute";

// 📚 Course pages
import AddCourse from "../pages/Courses/AddCourse";
import CourseList from "../pages/Courses/CourseList";
import CourseDetails from "../pages/Courses/CourseDetails";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructor"
          element={
            <ProtectedRoute>
              <InstructorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student"
          element={
            <ProtectedRoute>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* 📚 Course Management Routes */}
        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <CourseList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses/:id"
          element={
            <ProtectedRoute>
              <CourseDetails />
            </ProtectedRoute>
          }
        />

        {/* 🧑‍🏫 Only Admin & Instructor can Add/Edit courses */}
        <Route
          path="/courses/add"
          element={
            <RoleProtectedRoute roles={["admin", "instructor"]}>
              <AddCourse />
            </RoleProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
