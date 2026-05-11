import React, { useEffect, useState } from "react";

function Teachers() {

  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);
const [selectedTeacher, setSelectedTeacher] = useState("");
const [selectedSubject, setSelectedSubject] = useState("");
const [assigned, setAssigned] = useState([]);
  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    email: "",
    contact: ""
  });


  // ✅ Load teachers
  const loadTeachers = () => {
    fetch("http://localhost/exam/getUsers.php")
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          // filter only teachers
          const teacherList = data.data.filter(u => u.role === "teacher");
          setTeachers(teacherList);
        }
      });
  };

  useEffect(() => {
    loadTeachers();

    fetch("http://localhost/exam/getSubjects.php")
    .then(res => res.json())
    .then(data => {
      console.log("Subjects:", data); // debug

      if (data.status === "success") {
        setSubjects(data.data);
      }
    });

    fetch("http://localhost/exam/getAssignedSubjects.php")
    .then(res => res.json())
    .then(data => {
      console.log("Assigned:", data);

      if (data.status === "success") {
        setAssigned(data.data);
      }
    });

  }, []);

  // ✅ Add teacher
  const addTeacher = () => {

    if (!form.name || !form.username || !form.password) {
      alert("Fill all fields ❌");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("username", form.username);
    formData.append("password", form.password);
    formData.append("role", "teacher"); // fixed role
    formData.append("email", form.email);
    formData.append("contact", form.contact);

    fetch("http://localhost/exam/addUser.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          alert("Teacher Added ✅");

          setForm({
            name: "",
            username: "",
            password: "",
            email: "",
            contact: ""
          });

          loadTeachers();
        }
      });
  };

  // ✅ Delete teacher
  const deleteTeacher = (id) => {
    fetch(`http://localhost/exam/deleteUser.php?id=${id}`)
      .then(res => res.json())
      .then(() => {
        alert("Deleted ✅");
        loadTeachers();
      });
  };

  const assignSubject = () => {

  if (!selectedTeacher || !selectedSubject) {
    alert("Please select both ❌");
     
    return;
  }

  const formData = new FormData();
  formData.append("teacher_id", selectedTeacher);
  formData.append("subject_id", selectedSubject);

  fetch("http://localhost/exam/assignSubject.php", {
    method: "POST",
    body: formData
  })
    .then(res => res.json())
    .then(data => {
      console.log("Assign Response:", data);

      if (data.status === "success") {
        alert("Subject Assigned ✅");
        
        
        loadAssigned();
      } else {
        alert("Error ❌");
      }
    })
    .catch(err => console.log(err));
};

const loadAssigned = () => {
  fetch("http://localhost/exam/getAssignedSubjects.php")
    .then(res => res.json())
    .then(data => {
      if (data.status === "success") {
        setAssigned(data.data);
        
      }
    });
};

const deleteAssignment = (id) => {
  fetch(`http://localhost/exam/deleteAssignment.php?id=${id}`)
    .then(res => res.json())
    .then(() => {
      alert("Removed ✅");
      loadAssigned();
    });
};

  return (
    <div className="card p-3">

      <h4>Teachers Management</h4>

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
          <button className="btn btn-success w-100" onClick={addTeacher}>
            Add Teacher
          </button>
        </div>

      </div>

      <hr />

      <h5>Assign Subject to Teacher</h5>

<div className="row">

  {/* Teacher Dropdown */}
  <div className="col-md-4">
    <select
      className="form-control"
      value={selectedTeacher}
      onChange={(e) => setSelectedTeacher(e.target.value)}
    >
      <option value="">Select Teacher</option>
      {teachers.map(t => (
        <option key={t.id} value={t.id}>
          {t.name}
        </option>
      ))}
    </select>
  </div>

  {/* Subject Dropdown */}
  <div className="col-md-4">
    <select
      className="form-control"
      value={selectedSubject}
      onChange={(e) => setSelectedSubject(e.target.value)}
    >
      <option value="">Select Subject</option>
      {subjects.map(s => (
        <option key={s.id} value={s.id}>
          {s.subject_name}
        </option>
      ))}
    </select>
  </div>

  {/* Button */}
  <div className="col-md-4">
    <button className="btn btn-primary w-100" onClick={assignSubject}>
      Assign Subject
    </button>
  </div>

</div>

      {/* TABLE */}
      <h5>Teacher List</h5>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {teachers.length > 0 ? (
            teachers.map((t, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{t.name}</td>
                <td>{t.username}</td>
                <td>{t.email}</td>
                <td>{t.contact}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteTeacher(t.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No teachers found
              </td>
            </tr>
          )}
        </tbody>
      </table>

       <hr />

    <h5>Assigned Subjects</h5>

    <table className="table table-bordered mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>Teacher</th>
          <th>Subject</th>
          <th>Action</th>
        </tr>
      </thead>
<tbody>
        {assigned.length > 0 ? (
          assigned.map((a, i) => (
            <tr key={a.id}>
              <td>{i + 1}</td>
              <td>{a.teacher_name}</td>
              <td>{a.subject_name}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteAssignment(a.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
              ))
        ) : (
          <tr>
            <td colSpan="4" className="text-center">
              No assignments found
            </td>
          </tr>
        )}
      </tbody>
    </table>

    </div>
  );
}

export default Teachers;