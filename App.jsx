// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';          // student dashboard
import TeacherDashboard from './components/TeacherDashboard'; // teacher dashboard

function App() {
  const [userRole, setUserRole] = useState(null); // "student" | "teacher" | "admin"

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setUserRole={setUserRole} />} />

        <Route
          path="/dashboard"
          element={
            userRole === 'student' ? (
              <Dashboard />
            ) : userRole === 'teacher' ? (
              <TeacherDashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
