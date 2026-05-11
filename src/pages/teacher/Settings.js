import React, { useState } from "react";

function Settings() {

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // ✅ Change Password
  const handleChangePassword = () => {

    if (!oldPassword || !newPassword) {
      alert("Please fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("teacher_id", user.id);
    formData.append("old_password", oldPassword);
    formData.append("new_password", newPassword);

    fetch("http://localhost/exam/changePassword.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        console.log("Response:", data);

        if (data.status === "success") {
           alert(data.message + " ✅"); ;
          setOldPassword("");
          setNewPassword("");
        } else {
            alert(data.message + " ❌");  
        }
      })
      .catch(err => console.log(err));
      alert("Server error ❌");
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged out successfully");
    window.location.reload();
  };

  return (
    <div className="card p-3">

      <h4>Settings</h4>

      {/* 👤 PROFILE */}
      <div className="mb-4">
        <h5>Profile</h5>
        <p><b>Name:</b> {user.name || "N/A"}</p>
        <p><b>Email:</b> {user.email || "N/A"}</p>
      </div>

      {/* 🔐 CHANGE PASSWORD */}
      <div className="mb-4">
        <h5>Change Password</h5>

        <input
          type="password"
          placeholder="Old Password"
          className="form-control mb-2"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="New Password"
          className="form-control mb-2"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button className="btn btn-primary" onClick={handleChangePassword}>
          Update Password
        </button>
      </div>

      {/* 🚪 LOGOUT */}
      <button className="btn btn-danger" onClick={handleLogout}>
        Logout
      </button>

    </div>
  );
}

export default Settings;