import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import Navbar from "../component/Navbar";


function Home() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/login");  
  };
  return (
    <div className="home">
      <Navbar/>
      {/* Hero Section */}
      <div className="top">
        <div className="top-content">
          <h1>Internal Examination Management System</h1>
          <p>Manage students, exams and results efficiently</p>
          <button className="btn" onClick={handleClick}>Get Started</button>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="welcome">
        <h2>Welcome to the Internal Exam Management System</h2>
        <p>This system helps manage students, exams and marks easily.</p>
      </div>

    </div>
  );
}

export default Home;
