import React,{useState, useEffect} from "react";
import "./Student.css"
import Navbar from "../component/Navbar";
import { useNavigate,NavLink } from "react-router-dom";
import{
     Line
}from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function Student() {

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    console.log("Stored user:", storedUser); // 🔍 debug
    if (!storedUser) {
      navigate("/login");
      return;
    }
    if (storedUser.role !== "student") {
      navigate("/login");
      return;
    }
    setUser(storedUser);
  }, [navigate]);

  if (!user) {
    return <div>Loading...</div>;
  }

  //  Chart Data
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Performance",
        data: [40, 70, 85, 60, 75, 90],
        borderColor: "#3b82f6",
        tension: 0.4
      }
    ]
  };

  return (
    <div style={{ display: "flex" }}>

      {/* Sidebar */}
      <div style={{
        width: "220px",
        height: "100vh",
        background: "#1e293b",
        color: "white",
        padding: "20px"
      }}>
        <h3>IEMS</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><NavLink to="/student" className="sidebar-link">
      Dashboard
    </NavLink></li>
          <li><NavLink to="/student/profile" className="sidebar-link">
      Profile
    </NavLink></li>
          <li><NavLink to="/student/exams" className="sidebar-link">
      Exams
    </NavLink></li>
          <li><NavLink to="/student/marks" className="sidebar-link">
      Marks
    </NavLink></li>
          <li><NavLink to="/student/results" className="sidebar-link">
      Results
    </NavLink></li>
          <li><NavLink to="/student/settings" className="sidebar-link">
      Settings
    </NavLink></li>
        </ul>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "20px" }}>

        {/* <Navbar /> */}

        <h3>Welcome back, {user?.username} 👋</h3>

        {/* Cards */}
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <div className="card p-3">6 Total Exams</div>
          <div className="card p-3">4 Completed</div>
          <div className="card p-3">85.6% Average</div>
          <div className="card p-3">2 Results</div>
        </div>

        {/* Chart + Table */}
        <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>

          {/* Chart */}
          <div className="card p-3" style={{ width: "60%" }}>
            <h5>Performance Overview</h5>
            <Line data={data} />
          </div>

          {/* Table */}
          <div className="card p-3" style={{ width: "40%" }}>
            <h5>Recent Results</h5>
            <table className="table">
              <thead>
                <tr>
                  <th>Exam</th>
                  <th>Percentage</th>
                  <th>Result</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mid Term</td>
                  <td>82%</td>
                  <td>Pass</td>
                </tr>
                <tr>
                  <td>Unit Test</td>
                  <td>76%</td>
                  <td>Pass</td>
                </tr>
                <tr>
                  <td>Unit Test 2</td>
                  <td>90%</td>
                  <td>Pass</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Student;