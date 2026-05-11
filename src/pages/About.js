import React from "react";
import Navbar from "../component/Navbar";
function About() {
  return (
    <div>
      {/* <Navbar /> */}

      <div className="container mt-5">
        <h2 className="text-center mb-4">
          About Internal Examination Management System
        </h2>

        {/* Project Description */}
        <div className="card p-4 shadow mb-4">
          <p>
            The Internal Examination Management System is designed to manage
            student records, internal exams, and marks efficiently. It helps
            teachers to reduce manual work and maintain records digitally.
          </p>
        </div>

        {/* Features */}
        <div className="row">
          <div className="col-md-4">
            <div className="card p-3 shadow">
              <h5>Student Management</h5>
              <p>Add, update and manage student details.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 shadow">
              <h5>Marks Entry</h5>
              <p>Enter and manage internal exam marks.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 shadow">
              <h5>Result Generation</h5>
              <p>View and analyze student performance.</p>
            </div>
          </div>
        </div>

        {/* Technology Used */}
        <div className="card p-4 shadow mt-4">
          <h5>Technology Used</h5>
          <ul>
            <li>MySQL (Database)</li>
            <li>PHP (Backend)</li>
            <li>React.js (Frontend)</li>
            <li>Xampp (Server)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
