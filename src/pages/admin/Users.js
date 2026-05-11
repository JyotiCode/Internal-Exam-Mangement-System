import React, { useEffect, useState } from "react";

function User() {

  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    email: "",
  contact: "",
    role: "",
    class_id: ""
  });

  const [users, setUsers] = useState([]);
  const [students, setStudents] = useState([]);
const [classes, setClasses] = useState([]);
//dropdown state
const [selectedStudent, setSelectedStudent] = useState("");
const [selectedClass, setSelectedClass] = useState("");

  // ✅ Fetch all users
  const loadUsers = () => {
    fetch("http://localhost/exam/getUsers.php")
     .then(res => res.json())
      .then(data => {
        console.log("USERS API:", data);

        if (data && data.status === "success") {
          setUsers(Array.isArray(data.data) ? data.data : []);
        } else {
          setUsers([]);
        }
      })
      .catch(err => {
        console.log("Users API error:", err);
        setUsers([]);
      });
  };
  
  useEffect(() => {
  fetch("http://localhost/exam/getStudents.php")
    .then(res => res.json())
    .then(data => {
      console.log("STUDENTS API:", data);
      if (data && data.status === "success") {
        setStudents(Array.isArray(data.data) ? data.data : []);
      } else {
        setStudents([]);
      }
    })
     .catch(err => {
        console.log("Students API error:", err);
        setStudents([]);
      });
    
//classes
  fetch("http://localhost/exam/getClasses.php")
   .then(res => res.json())
      .then(data => {
        console.log("CLASSES API:", data);

        if (data && data.status === "success") {
          setClasses(Array.isArray(data.data) ? data.data : []);
        } else {
          setClasses([]);
        }
      })
      .catch(err => {
        console.log("Classes API error:", err);
        setClasses([]);
      });
}, []);

//load users on start
  useEffect(() => {
    loadUsers();
  }, []);

  
  // ✅ Add User
  const addUser = () => {

    if (!form.name || !form.username || !form.password || !form.role) {
      alert("All fields are required ❌");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("username", form.username);
    formData.append("password", form.password);
    formData.append("email", form.email);
formData.append("contact", form.contact);
    formData.append("role", form.role);
    formData.append("class_id", form.class_id);

    console.log("Sending:", form);

    fetch("http://localhost/exam/addUser.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        console.log("Response:", data);

        if (data.status === "success") {
          alert("User Added ✅");

          // reset form
          setForm({
            name: "",
            username: "",
            password: "",
            email:"",
            contact: "",
            role: "",
            class_id: ""
          });

          // reload list
          loadUsers();
        } else {
          alert("Error ❌");
        }
      })
      .catch(err => console.log(err));
  };

  //assignstudents
  const assignStudent = () => {

  if (!selectedStudent || !selectedClass) {
    alert("Select both ❌");
    return;
  }

  const formData = new FormData();
  formData.append("student_id", selectedStudent);
  formData.append("class_id", selectedClass);

  fetch("http://localhost/exam/assignStudentToClass.php", {
    method: "POST",
    body: formData
  })
    .then(res => res.json())
      .then(data => {
        console.log("ASSIGN RESPONSE:", data);

        if (data.status === "success") {
          alert("Assigned Successfully ✅");
        } else {
          alert("Assignment Failed ❌");
        }
      })
      .catch(err => console.log("Assign error:", err));
};

  return (
    <div className="card p-3">

      <h4>Users Management</h4>

      {/* FORM */}
      <div className="row">

        <div className="col-md-4">
          <input
            placeholder="Name"
            className="form-control mb-2"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div className="col-md-4">
          <input
            placeholder="Username"
            className="form-control mb-2"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
        </div>

        <div className="col-md-4">
          <input
            type="password"
            placeholder="Password"
            className="form-control mb-2"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        <div className="col-md-4">
  <input
    placeholder="Email"
    className="form-control mb-2"
    value={form.email}
    onChange={(e) => setForm({ ...form, email: e.target.value })}
  />
</div>

<div className="col-md-4">
  <input
    placeholder="Contact"
    className="form-control mb-2"
    value={form.contact}
    onChange={(e) => setForm({ ...form, contact: e.target.value })}
  />
</div>

        <div className="col-md-4">
          <select
            className="form-control mb-2"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="">Select Role</option>
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
          </select>
        </div>

        <div className="col-md-4">
          <input
            placeholder="Class ID (only for students)"
            className="form-control mb-2"
            value={form.class_id}
            onChange={(e) => setForm({ ...form, class_id: e.target.value })}
          />
        </div>

        <div className="col-md-4">
          <button className="btn btn-success w-100" onClick={addUser}>
            Add User
          </button>
        </div>

      </div>

      <hr />


      <div className="card p-3 mt-3">

  <h5>Assign Student to Class</h5>

  <div className="row">

    {/* Student Dropdown */}
    <div className="col-md-4">
      <select
        className="form-control"
        value={selectedStudent}
        onChange={(e) => setSelectedStudent(e.target.value)}
      >
        <option value="">Select Student</option>
     
      {students.length > 0 ? (
    students.map((s) => (
      <option key={s.id} value={s.id}>
        {s.name} ({s.email})
      </option>
    ))
  ) : (
    <option disabled>No Students Found</option>
  )}
      </select>
    </div>

    {/* Class Dropdown */}
    <div className="col-md-4">
      <select
        className="form-control"
        value={selectedClass}
        onChange={(e) => setSelectedClass(e.target.value)}
      >
        <option value="">Select Class</option>

        {classes.map(c => (
          <option key={c.id} value={c.id}>
            {c.class_name}
          </option>
        ))}
      </select>
    </div>

    {/* Button */}
    <div className="col-md-4">
      <button className="btn btn-primary w-100" onClick={assignStudent}>
        Assign
      </button>
    </div>

  </div>

</div>

 <hr />


      {/* USERS TABLE */}
      <h5>User List</h5>

      <table className="table table-bordered mt-2">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Role</th>
            <th>Class ID</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((u, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{u.name}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>{u.contact}</td>
                <td>{u.role}</td>
                <td>{u.class_id || "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}

export default User;