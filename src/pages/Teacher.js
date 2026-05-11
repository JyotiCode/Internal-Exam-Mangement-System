import React, { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaTachometerAlt,
  FaChartBar,
  FaUsers,
  FaBook,
  FaFileAlt,
  FaCog,
  FaSignOutAlt,
  FaClipboardList,
  FaChalkboardTeacher,
  FaUserEdit,
  FaEnvelope,
  FaChartLine
} from "react-icons/fa";
import Classes from "./teacher/Classes";
import Exams from "./teacher/Exams";
import MarksEntry from "./teacher/MarksEntry";
import Reports from "./teacher/Reports";
import Messages from "./teacher/Messages";
import Settings from "./teacher/Settings";
import "./Teacher.css";

function Teacher() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard");
  const [classOverview, setClassOverview] = useState([]);
const [activities, setActivities] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const [dashboard, setDashboard] = useState({
  classes: 0,
  exams: 0,
  students: 0,
  tasks: 0
});

//login check
  useEffect(() => {
    if (!user || user.role !== "teacher") {
      navigate("/login");
    }
  }, []);
//load dashboard data
   useEffect(() => {
    fetch(`http://localhost/exam/getTeacherDashboard.php?teacher_id=${user.id}`)
      .then(res => res.json())
      .then(data => {
        console.log("DASHBOARD:", data);
        if (data.status === "success") {
          setDashboard(data.data);
        }
      })
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  /*  CLASS OVERVIEW  */
  fetch(`http://localhost/exam/getClassOverview.php?teacher_id=${user.id}`)
    .then(res => res.json())
    .then(data => {
      console.log("CLASS OVERVIEW:", data);
      if (data.status === "success") {
        setClassOverview(data.data);
      }
    });

  /* RECENT ACTIVITIES */
  fetch(`http://localhost/exam/getRecentActivities.php?teacher_id=${user.id}`)
    .then(res => res.json())
    .then(data => {
      console.log("ACTIVITIES:", data);
      if (data.status === "success") {
        setActivities(data.data);
      }
    });

}, []);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
    }
  };

  return (
    
    <div className="d-flex">
      {/* Sidebar */}

      <div
        className="bg-dark text-white p-3"
        style={{ width: "220px", minHeight: "100vh" }}
      >
        <h4 className="logo">IEMS</h4>

        <ul className="list-unstyled mt-4">
          <li
            className={`sidebar-link ${activePage === "dashboard" ? "active" : ""}`}
            onClick={() => setActivePage("dashboard")}
          >
            <FaTachometerAlt /> Dashboard
          </li>

          <li
            onClick={() => setActivePage("classes")}
            className={`sidebar-link ${activePage === "classes" ? "active" : ""}`}
          >
            <FaChalkboardTeacher />
            My Classes
          </li>

          <li
            onClick={() => setActivePage("exams")}
            className={`sidebar-link ${activePage === "exams" ? "active" : ""}`}
          >  <FaClipboardList /> 
            Exams
          </li>

          <li
            onClick={() => setActivePage("marks")}
            className={`sidebar-link ${activePage === "marks" ? "active" : ""}`}
          > <FaUserEdit />
            Marks Entry
          </li>

          <li
            onClick={() => setActivePage("reports")}
            className={`sidebar-link ${activePage === "reports" ? "active" : ""}`}
          >
             <FaChartLine />
            Reports
          </li>

          <li
            onClick={() => setActivePage("messages")}
            className={`sidebar-link ${activePage === "messages" ? "active" : ""}`}
          > <FaEnvelope />
            Messages
          </li>

          <li
            onClick={() => setActivePage("settings")}
            className={`sidebar-link ${activePage === "settings" ? "active" : ""}`}
          >
            <FaCog />  
            Settings
          </li>
        </ul>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt />
          Logout
        </button>
      </div>

      {/* Main */}

      <div style={{ flex: 1, padding: "20px" }}>
        {/* DASHBOARD*/}
        {activePage === "dashboard" && (
          <div>
            <h4>Welcome, {user?.username} 👋</h4>

            {/* Cards */}
            <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
              <div className="card p-3"><h3>{dashboard.classes}</h3>
                <p>Classes Assigned</p>
</div>

              <div className="card p-3">  <h3>{dashboard.exams}</h3>
                <p>Exams Created</p></div>

              <div className="card p-3"><h3>{dashboard.students}</h3>
                <p>Total Students</p></div>

              <div className="card p-3"><h3>{dashboard.tasks}</h3>
                <p>Pending Tasks</p></div>
            </div>

            {/* Bottom Section */}
            <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
              {/* Class Overview */}
              <div className="card p-3" style={{ width: "60%" }}>
                <h5>Class Overview</h5>

                <table className="table">
                  <thead>
                    <tr>
                      <th>Class</th>
                      <th>Students</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                    <tbody>
        {classOverview.length > 0 ? (
          classOverview.map((c) => (
            <tr key={c.id}>
              <td>{c.class_name}</td>
              <td>{c.total_students}</td>
              <td>
                <button className="btn btn-primary btn-sm">
                  View
                </button>
              </td>
            </tr>
          ))
        ) : (
           <tr>
            <td colSpan="3">No data found</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>

              {/* Recent Activities */}
              <div className="card p-3" style={{ width: "40%" }}>
                <h5>Recent Activities</h5>
                <ul>
                   {activities.length > 0 ? (
        activities.map((a, i) => (
          <li key={i}>
            {a.message} - {a.time}
          </li>
        ))
      ) : (
        <li>No recent activity</li>
      )}
                </ul>
              </div>
            </div>
          </div>
        )}
        {activePage === "dashboard" && <h3>Dashboard Content</h3>}
        {activePage === "classes" && <Classes />}
        {activePage === "exams" && <Exams />}
        {activePage === "marks" && <MarksEntry />}
        {activePage === "reports" && <Reports />}
        {activePage === "messages" && <Messages />}
        {activePage === "settings" && <Settings />}
      </div>
    </div>
  );
}

export default Teacher;
