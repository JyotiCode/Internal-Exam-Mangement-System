import React, { useEffect, useState } from "react";

function Exams() {

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [exams, setExams] = useState([]);
  const [teachers, setTeachers] = useState([]);
const [selectedTeacherId, setSelectedTeacherId] = useState("");
  

  const [form, setForm] = useState({
    exam_name: "",
    class_id: "",
    subject_id: "",
    exam_date: "",
    total_marks: ""
  });

  // ✅ Load Classes
  const loadClasses = () => {
    fetch("http://localhost/exam/getClasses.php")
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setClasses(data.data);
        }
      });
  };

  // ✅ Load Exams
  const loadExams = () => {
    fetch("http://localhost/exam/getExam.php")
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setExams(data.data);
        }
      });
  };

  //Load Teachers
  const loadTeachers = () => {
    fetch("http://localhost/exam/getUsers.php")
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          const onlyTeachers = data.data.filter(u => u.role === "teacher");
          setTeachers(onlyTeachers);
        }
      });
  };

  

  useEffect(() => {
    loadClasses();
    loadExams();
     loadTeachers();
  }, []);

  // ✅ Load Subjects when class changes
  const handleClassChange = (classId) => {
    setForm({ ...form, class_id: classId, subject_id: "" });

    fetch(`http://localhost/exam/getSubjectsByClass.php?class_id=${classId}`)
      .then(res => res.json())
      .then(data => {
        console.log("Subjects:", data);

        if (data.status === "success") {
          setSubjects(data.data);
        } else {
          setSubjects([]);
        }
      });
  };

  // ✅ Add Exam
  const addExam = () => {

    if (
      !form.exam_name ||
      !form.class_id ||
      !form.subject_id ||
      !form.exam_date ||
      !form.total_marks ||
      !selectedTeacherId 
    ) {
      alert("Fill all fields ");
      return;
    }

    const formData = new FormData();
    formData.append("exam_name", form.exam_name);
    formData.append("class_id", form.class_id);
    formData.append("subject_id", form.subject_id);
    formData.append("exam_date", form.exam_date);
    formData.append("total_marks", form.total_marks);
    formData.append("teacher_id",  selectedTeacherId); 

    fetch("http://localhost/exam/addExam.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          alert("Exam Added ");
          setForm({
            exam_name: "",
            class_id: "",
            subject_id: "",
            exam_date: "",
            total_marks: ""
          });
          setSelectedTeacherId("");
          setSubjects([]);
          loadExams();
        } else {
      alert("Error ❌");
    }
      })
      .catch(err => console.log(err));
  };

  // ✅ Delete Exam
  const deleteExam = (id) => {
    fetch(`http://localhost/exam/deleteExam.php?id=${id}`)
      .then(res => res.json())
      .then(() => {
        alert("Deleted ✅");
        loadExams();
      });
  };

  return (
    <div className="card p-3">

      <h4>Exam Management</h4>

      {/* FORM */}
      <div className="row">

        <div className="col-md-3">
          <input
            className="form-control mb-2"
            placeholder="Exam Name"
            value={form.exam_name}
            onChange={(e) =>
              setForm({ ...form, exam_name: e.target.value })
            }
          />
        </div>

        <div className="col-md-2">
          <select
            className="form-control mb-2"
            value={form.class_id}
            onChange={(e) => handleClassChange(e.target.value)}
          >
            <option value="">Class</option>
            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.class_name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-2">
          <select
            className="form-control mb-2"
            value={form.subject_id}
            onChange={(e) =>
              setForm({ ...form, subject_id: e.target.value })
            }
          >
            <option value="">Subject</option>
            {subjects.map(s => (
              <option key={s.id} value={s.id}>
                {s.subject_name}
              </option>
            ))}
          </select>
        </div>

         <div className="col-md-2">
          <select
            className="form-control mb-2"
            value={selectedTeacherId}
            onChange={(e) => setSelectedTeacherId(e.target.value)}
          >
                 <option value="">Teacher</option>
            {teachers.map(t => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-2">
          <input
            type="date"
            className="form-control mb-2"
            value={form.exam_date}
            onChange={(e) =>
              setForm({ ...form, exam_date: e.target.value })
            }
          />
        </div>

        <div className="col-md-1">
          <input
            type="number"
            className="form-control mb-2"
            placeholder="Marks"
            value={form.total_marks}
            onChange={(e) =>
              setForm({ ...form, total_marks: e.target.value })
            }
          />
        </div>

        <div className="col-md-2">
          <button className="btn btn-success w-100" onClick={addExam}>
            Add Exam
          </button>
        </div>

      </div>

      <hr />

      {/* TABLE */}
      <h5>Exam List</h5>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Exam</th>
            <th>Class</th>
            <th>Subject</th>
            <th>Date</th>
            <th>Marks</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {exams.length > 0 ? (
            exams.map((e, i) => (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td>{e.exam_name}</td>
                <td>{e.class_name}</td>
                <td>{e.subject_name}</td>
                <td>{e.exam_date}</td>
                <td>{e.total_marks}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteExam(e.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No exams found
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Exams;