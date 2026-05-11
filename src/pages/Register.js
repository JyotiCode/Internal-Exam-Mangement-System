import React, { useState } from "react";
import Navbar from "../component/Navbar";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    username: "",
    password: "",
    role: "admin",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/;

    if (!emailPattern.test(formData.email)) {
      setError("Enter valid email");
      return;
    }

    if (!passwordPattern.test(formData.password)) {
      setError("Password must be strong (8+ chars, letter, number, special)");
      return;
    }

    setError("");

    // 🔥 Generate User ID
    const userId = "USER" + Math.floor(Math.random() * 10000);

    const userData = {
      ...formData,
      userId,
    };

    // 🔥 Save in localStorage
    localStorage.setItem(userId, JSON.stringify(userData));

    alert(`Registered Successfully!\nYour User ID: ${userId}`);

    setError("");

    try {
      // 🔥 Send data to PHP backend
      const response = await fetch("http://localhost/exam/register.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `name=${formData.name}&email=${formData.email}&contact=${formData.contact}&username=${formData.username}&password=${formData.password}&role=${formData.role}`,
      });

      const result = await response.text();
      alert(result);

      if (result.includes("success")) {
        navigate("/login");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Try again.");
    }
  };

  return (
    <div>
      <Navbar />

      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "90vh" }}
      >
        <div className="card p-4" style={{ width: "30rem" }}>
          <h4 className="text-center">Register</h4>

          <form onSubmit={handleRegister}>
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              className="form-control mb-3"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="contact"
              placeholder="Enter Contact"
              className="form-control mb-3"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="username"
              placeholder="Enter Username"
              className="form-control mb-3"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              className="form-control mb-3"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              className="form-control mb-3"
              onChange={handleChange}
              required
            />

            {/* Role Dropdown */}
            <select
              name="role"
              className="form-control mb-3"
              onChange={handleChange}
            >
              <option value="admin">Register as Admin</option>
              <option value="teacher">Register as Teacher</option>
              <option value="student">Register as Student</option>
            </select>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <button className="btn btn-success w-100">Register</button>
          </form>

          <p className="mt-3">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
