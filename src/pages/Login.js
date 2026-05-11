import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    // console.log(formData);

    const formBody = new URLSearchParams();
    formBody.append("username", formData.username);
    formBody.append("password", formData.password);

    setError("");
    // Password regex
    try {
      const response = await fetch("http://localhost/exam/login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody.toString(),
      });

      const result = await response.json();
      console.log("LOGIN RESULT:", result);

      // 🔥 Role-based redirect
      if (result.status === "success") {
        localStorage.setItem("user", JSON.stringify(result.users));
        if (result.users.role === "admin") {
          navigate("/admin");
        } else if (result.users.role === "teacher") {
          navigate("/teacher");
        } else if (result.users.role === "student") {
          navigate("/student");
        }
      } else {
        // setError("Invalid username or password");
        setError(result.message);
      }
    } catch (error) {
      console.error(error);
      setError("Server error");
    }
  };

  return (
    <div>
      <Navbar />
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "90vh" }}
      >
        <div className="card" style={{ width: "20rem" }}>
          {/* <img src="..." class="card-img-top" alt="..."> */}
          <div className="card-body">
            <h5 className="text-center">Login</h5>
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label">User Name</label>
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  placeholder="Enter User name"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter Password"
                  onChange={handleChange}
                  required
                />
              </div>

              {error && <p style={{ color: "red" }}>{error}</p>}

              <button type="submit" className="btn btn-primary w-100">
                Login
              </button>
            </form>
            <p className="card-text">
              New User? <Link to="/register">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
