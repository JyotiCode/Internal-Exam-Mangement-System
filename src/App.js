import logo from './logo.svg';
import './App.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Navbar from './component/Navbar';
// import AdminDashboard from "./pages/admin-dashboard"
import Admin from "./pages/Admin"
import Teacher from "./pages/Teacher"
import Student from "./pages/Student"
import Classes from './pages/teacher/Classes';
import Exams from './pages/teacher/Exams';
import MarksEntry from './pages/teacher/MarksEntry';
import Reports from './pages/teacher/Reports';
import Messages from './pages/teacher/Messages';
import Settings from './pages/teacher/Settings';
import Users from './pages/admin/Users';

function App() {
  return (
    
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>}/>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="/teacher" element={<Teacher/>}/>
        <Route path="/student" element={<Student/>}/>
        <Route path="/classes" element={<Classes/>}/>
        <Route path="/exams" element={<Exams/>}/>
        <Route path="/marks-entry" element={<MarksEntry/>}/>
        <Route path="/reports" element={<Reports/>}/>
         <Route path="/messages" element={<Messages/>}/>
         <Route path="/settings" element={<Settings/>}/>
         <Route path="/users" element={<Users/>}/>
      </Routes>
    </Router>

   
  );
}

export default App;
