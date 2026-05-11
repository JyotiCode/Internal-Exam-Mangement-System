import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Exams() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleDateChange = (id, newDate) => {
    const updated = exams.map((exam) =>
      exam.id === id ? { ...exam, exam_date: newDate } : exam,
    );
    setExams(updated);
  };

  const updateDate = (id, exam_date) => {
    const formData = new FormData();
    formData.append("id", id);
    formData.append("exam_date", exam_date);

    fetch("http://localhost/exam/updateExam.php", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          alert("Date Updated ✅");
        } else {
          alert("Update Failed ❌");
        }
      })
      .catch((err) => console.log(err));
  };

  const [form, setForm] = useState({
    exam_name: "",
    class_id: "",
    subject: "",
    exam_date: "",
    total_marks: "",
  });

  // ✅ Fetch Exams
  const loadExams = () => {
    fetch(`http://localhost/exam/getExam.php?teacher_id=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setExams(data.data);
        }
      })
      .catch((err) => console.log(err));
  };
  useEffect(() => {
    loadExams();
  }, []);

  // ✅ Handle Input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Create Exam
  const createExam = (e) => {
    e.preventDefault();
    //  console.log("Button Clicked 🔥");

    if (loading) return; // 🔥 prevent double click
    setLoading(true);

    // const formData = new URLSearchParams();
    const formData = new FormData();
    formData.append("exam_name", form.exam_name);
    formData.append("class_id", form.class_id);
    formData.append("subject", form.subject);
    formData.append("exam_date", form.exam_date);
    formData.append("total_marks", form.total_marks);
    formData.append("teacher_id", user.id);

    fetch("http://localhost/exam/createExam.php", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        // console.log("Response:", data)
        setLoading(false);
        if (data.status === "success") {
          alert("Exam Created Successfully");
          loadExams();

          // reset form
          setForm({
            exam_name: "",
            class_id: "",
            subject: "",
            exam_date: "",
            total_marks: "",
          });

          // ✅ Redirect to Exams page
          // navigate("/exams");
        } else {
          alert("Error: " + data.message);
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div>
      {/* Create Exam */}
      <div className="card p-3">
        <h5>Create Exam</h5>

        <input
          name="exam_name"
          value={form.exam_name}
          placeholder="Exam Name"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          name="class_id"
          value={form.class_id}
          placeholder="Class ID"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          name="subject"
          value={form.subject}
          placeholder="Subject"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          type="date"
          name="exam_date"
          value={form.exam_date}
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          name="total_marks"
          value={form.total_marks}
          placeholder="Total Marks"
          onChange={handleChange}
          className="form-control mb-2"
        />

        <button
          className="btn btn-success"
          onClick={createExam}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Exam"}
        </button>
      </div>

      {/* Show Exams */}
      <div className="card p-3 mt-4">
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
                    <button onClick={() => updateDate(e.id, e.exam_date)}>
                      Update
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

        {/* <h5>My Exams</h5>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Marks</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {exams.length > 0 ? (
              exams.map((e, i) => (
                <tr key={i}>
                  <td>{e.exam_name}</td>
                  <td>{e.subject}</td>
                  <td><input
          type="date"
          value={e.exam_date}
          onChange={(event) => handleDateChange(e.id, event.target.value)}
        /></td>
                  <td>{e.total_marks}</td>
                  <td>
        <button onClick={() => updateDate(e.id, e.exam_date)}>
          Update
        </button>
      </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No exams found</td>
              </tr>
            )}
          </tbody>
        </table> */}
      </div>
    </div>
  );
}

export default Exams;
