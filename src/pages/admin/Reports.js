import React, { useEffect, useState } from "react";

function Reports() {

  const [exams, setExams] = useState([]);
  const [report, setReport] = useState([]);

  // ✅ Load exams
  useEffect(() => {
    fetch("http://localhost/exam/getExam.php")
      .then(res => res.json())
      .then(data => {
        console.log("Exams:", data);

        if (data.status === "success") {
          setExams(data.data);
        }
      });
  }, []);

  // ✅ Load report
  const loadReport = (examId) => {
    if (!examId) return;

    fetch(`http://localhost/exam/getReport.php?exam_id=${examId}`)
      .then(res => res.json())
      .then(data => {
        console.log("Report:", data);

        if (data.status === "success") {
          setReport(data.data);
        } else {
          setReport([]);
        }
      });
  };

  return (
    <div className="card p-3">

      <h4>Reports</h4>

      {/* SELECT EXAM */}
      <select
        className="form-control mb-3"
        onChange={(e) => loadReport(e.target.value)}
      >
        <option value="">Select Exam</option>

        {exams.map(e => (
          <option key={e.id} value={e.id}>
            {e.exam_name} - {e.subject_name}
          </option>
        ))}
      </select>

      {/* TABLE */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Roll No</th>
            <th>Name</th>
            <th>Marks</th>
            <th>Subject</th>
            <th>Class</th>
            <th>Exam</th>
          </tr>
        </thead>

        <tbody>
          {report.length > 0 ? (
            report.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{r.roll_no}</td>
                <td>{r.name}</td>
                <td>{r.marks ?? "-"}</td>
                <td>{r.subject_name}</td>
                <td>{r.class_name}</td>
                <td>{r.exam_name}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Reports;