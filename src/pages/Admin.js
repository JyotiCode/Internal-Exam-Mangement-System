import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaBook,
  FaFileAlt,
  FaCog,
  FaSignOutAlt,
  FaClipboardList,
  FaChalkboardTeacher
} from "react-icons/fa";

import "./Admin.css"

import User from "./admin/Users";
import Teachers from "./admin/Teachers";
import Subjects from "./admin/Subjects";
import Exams from "./admin/Exams";
import Reports from "./admin/Reports";
import Settings from "./admin/Settings";

function Admin() {
  const navigate = useNavigate();
  

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [activePage, setActivePage] = useState("dashboard");

  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    subjects: 0,
    exams: 0
  });


  // 🔒 Protect route
  useEffect(() => {
    if (!user.id || user.role !== "admin") {
      navigate("/login", { replace: true });
    }
  }, []);

  // 📊 Fetch dashboard stats (you can connect API later)
  useEffect(() => {
    fetch("http://localhost/exam/adminStats.php")
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setStats(data.data);
        }
      })
      .catch(() => {
        // fallback dummy data
        setStats({
          students: 150,
          teachers: 20,
          subjects: 10,
          exams: 25
        });
      });
  }, []);

  // 🔴 Logout
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="d-flex">

      {/* Sidebar */}
      <div  className="bg-dark text-white p-3" style={{ width: "220px", minHeight: "100vh" }}>
        <h4 className="logo">IEMS</h4>

        <ul className="list-unstyled mt-4">

           <li className={activePage === "dashboard" ? "active" : ""}
        onClick={() => setActivePage("dashboard")}>
      <FaTachometerAlt /> Dashboard
    </li>

           <li className={activePage === "users" ? "active" : ""}
        onClick={() => setActivePage("users")}>
      <FaUsers /> Users
    </li>

    <li
  className={activePage === "teachers" ? "active" : ""}
  onClick={() => setActivePage("teachers")}
>
  <FaChalkboardTeacher /> Teachers
</li>

          <li className={activePage === "subjects" ? "active" : ""}
        onClick={() => setActivePage("subjects")}>
      <FaBook /> Subjects
    </li>

         <li className={activePage === "exams" ? "active" : ""}
        onClick={() => setActivePage("exams")}>
      <FaClipboardList /> Exams
    </li>


           <li className={activePage === "reports" ? "active" : ""}
        onClick={() => setActivePage("reports")}>
      <FaFileAlt /> Reports
    </li>

           <li className={activePage === "settings" ? "active" : ""}
        onClick={() => setActivePage("settings")}>
      <FaCog /> Settings
    </li>

         <li className="logout-btn" onClick={handleLogout}>
      <FaSignOutAlt /> Logout
    </li>

        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-3">

        {/* Top Bar */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <input className="form-control w-50" placeholder="Search here..." />
          <div>
            <b>{user.name || "Admin"}</b> <br />
            <small>Super Admin</small>
          </div>
        </div>

        {/* Dashboard */}
        {activePage === "dashboard" && (
          <>
            <h4>Admin Dashboard</h4>
            <p>System overview and statistics.</p>

            {/* Stats Cards */}
            <div className="row">

              <div className="col-md-3">
                <div className="card p-3 text-center">
                  <h3>{stats.students}</h3>
                  <p>Total Students</p>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card p-3 text-center">
                  <h3>{stats.teachers}</h3>
                  <p>Teachers/Staff</p>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card p-3 text-center">
                  <h3>{stats.subjects}</h3>
                  <p>Subjects</p>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card p-3 text-center">
                  <h3>{stats.exams}</h3>
                  <p>Exams</p>
                </div>
              </div>

            </div>

            {/* Bottom Section */}
            <div className="row mt-4">

              <div className="col-md-6">
                <div className="card p-3">
                  <h5>System Overview</h5>
                  <p>(Chart can be added later)</p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card p-3">
                  <h5>Recent Activities</h5>
                  <ul>
                    <li>New exam created</li>
                    <li>New user added</li>
                    <li>Results published</li>
                    <li>System backup completed</li>
                  </ul>
                </div>
              </div>

            </div>
          </>
        )}

        {/* Other Pages Placeholder */}
        {/* {activePage !== "dashboard" && (
          <div className="card p-3">
            <h5>{activePage.toUpperCase()}</h5>
            <p>Coming Soon...</p>
          </div>
        )} */}
        {/* {activePage === "teachers" && (
  <div className="card p-3">
  </div>
)} */}

{activePage === "users" && <User />}

{activePage === "teachers" && <Teachers />}

{activePage === "subjects" && <Subjects />}
{activePage === "exams" && <Exams/>}
{activePage === "reports" && <Reports/>}
{activePage === "settings" && <Settings/>}
      </div>
    </div>
  );
}

export default Admin;