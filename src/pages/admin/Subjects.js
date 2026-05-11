import React, { useEffect, useState } from "react";

function Subjects() {

  const [subjects, setSubjects] = useState([]);
  const [classes, setClasses] = useState([]);

  const [form, setForm] = useState({
    subject_name: "",
    class_id: ""
  });

  // ✅ Load subjects
  const loadSubjects = () => {
    fetch("http://localhost/exam/getSubjects.php")
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setSubjects(data.data);
        }
      });
  };

  // ✅ Load classes
  const loadClasses = () => {
    fetch("http://localhost/exam/getClasses.php")
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setClasses(data.data);
        }
      });
  };

  useEffect(() => {
    loadSubjects();
    loadClasses();
  }, []);

  // ✅ Add subject
  const addSubject = () => {

    if (!form.subject_name || !form.class_id) {
      alert("Fill all fields ❌");
      return;
    }

    const formData = new FormData();
    formData.append("subject_name", form.subject_name);
    formData.append("class_id", form.class_id);

    fetch("http://localhost/exam/addSubject.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          alert("Subject Added ✅");
          setForm({ subject_name: "", class_id: "" });
          loadSubjects();
        }
      });
  };

  // ✅ Delete subject
  const deleteSubject = (id) => {
    fetch(`http://localhost/exam/deleteSubject.php?id=${id}`)
      .then(res => res.json())
      .then(() => {
        alert("Deleted ✅");
        loadSubjects();
      });
  };

  return (
    <div className="card p-3">

      <h4>Subjects Management</h4>

      {/* FORM */}
      <div className="row">

        <div className="col-md-4">
          <input
            placeholder="Subject Name"
            className="form-control mb-2"
            value={form.subject_name}
            onChange={(e) =>
              setForm({ ...form, subject_name: e.target.value })
            }
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-control mb-2"
            value={form.class_id}
            onChange={(e) =>
              setForm({ ...form, class_id: e.target.value })
            }
          >
            <option value="">Select Class</option>

            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.class_name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <button className="btn btn-success w-100" onClick={addSubject}>
            Add Subject
          </button>
        </div>

      </div>

      <hr />

      {/* TABLE */}
      <h5>Subjects List</h5>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Subject</th>
            <th>Class</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {subjects.length > 0 ? (
            subjects.map((s, i) => (
              <tr key={s.id}>
                <td>{i + 1}</td>
                <td>{s.subject_name}</td>
                <td>
                  {classes.find(c => c.id == s.class_id)?.class_name || "-"}
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteSubject(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No subjects found
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Subjects;