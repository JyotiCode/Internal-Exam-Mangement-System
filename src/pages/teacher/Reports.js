import React, { useEffect, useState } from "react";

function Reports() {

  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedExam, setSelectedExam] = useState("");

  // ✅ Load Exams
  useEffect(() => {
    fetch("http://localhost/exam/getExam.php?teacher_id=5")
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setExams(data.data);
        }
      });
  }, []);

  // ✅ Load Report Data
  const loadReport = (examId) => {
    setSelectedExam(examId);

    fetch(`http://localhost/exam/getReport.php?exam_id=${examId}`)
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setStudents(data.data);
        }
      });
  };

  return (
    <div className="card p-3">

      <h4>Exam Reports</h4>

      {/* Select Exam */}
      <select
        className="form-control mb-3"
        onChange={(e) => loadReport(e.target.value)}
      >
        <option value="">Select Exam</option>

        {exams.map(e => (
          <option key={e.id} value={e.id}>
            {e.exam_name} ({e.subject})
          </option>
        ))}
      </select>

      {/* Report Table */}
      <table className="table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Marks</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((s, i) => (
              <tr key={i}>
                <td>{s.roll_no || "N/A"}</td>
                <td>{s.name}</td>
                <td>{s.marks || 0}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No Data Found</td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Reports;