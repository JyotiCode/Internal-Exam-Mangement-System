import React, { useEffect, useState } from "react";

function MarksEntry() {


const user = JSON.parse(localStorage.getItem("user")) || {};
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedExam, setSelectedExam] = useState("");
  const [subjects, setSubjects] = useState([]);
const [selectedSubject, setSelectedSubject] = useState("");
  console.log("MarksEntry Loaded");
  console.log("USER:", user);
  console.log("EXAMS STATE:", exams);

  // load exams
  useEffect(() => {
    // if(!user.id) return;

  // fetch(`http://localhost/exam/getExam.php?teacher_id=${user.id}`)
  fetch(`http://localhost/exam/getExam.php?teacher_id=${user.id}`)

    .then(res => res.json())
    .then(data => {
      console.log("Exam API:", data); // 🔥 debug

      if (data.status === "success") {
        setExams(data.data) ;
      } else {
        setExams([]);
      }
    })
    .catch(err => {
      console.log("Error:", err);
      // setExams([]);
    });
}, []);

 // ✅ Load students when exam selected
  const handleExamChange = (examId) => {
    setSelectedExam(examId);

    const selected = exams.find(e => e.id == examId);
     if (selected) {
    // setSubjects([selected.subject]); // simple case (1 subject per exam)
    setSelectedSubject(selected.subject_name);
  }

  if (examId) {
    fetch(`http://localhost/exam/getStudentsByExam.php?exam_id=${examId}`)
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setStudents(data.data);
        } else {
          setStudents([]);
        }
      });
  }
};

const loadStudents = () => {

  if (!selectedExam) {
    alert("Select exam first");
    return;
  }

    fetch(`http://localhost/exam/getStudentsByExam.php?exam_id=${selectedExam}`)
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
  setStudents(data.data);
} else {
  setStudents([]);
}
      })
      .catch(err => console.log(err));
  };

   // ✅ Handle marks change
const handleMarksChange = (id, value) => {
  const updated = students.map(s =>
    s.id === id ? { ...s, marks: value } : s
  );
  setStudents(updated);
};

 // ✅ Save Single Student Marks
  const updateSingleMarks = (studentId, marks) => {

    if (!marks) {
      alert("Enter marks");
      return;
    }
    const formData = new FormData();
    formData.append("student_id", studentId);
    formData.append("exam_id", selectedExam);
    formData.append("marks", marks);

     fetch("http://localhost/exam/saveMarks.php", {
      method: "POST",
      body: formData
    })
    .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          alert("Saved ✅");
        } else {
          alert("Error ❌");
        }
      })
      .catch(err => console.log(err));
  };


// ✅ Submit all marks
  const submitAllMarks = () => {

    if (!selectedExam) {
      alert("Please select exam");
      return;
    }
     students.forEach((s) => {
      if (!s.marks) return;

       const formData = new FormData();
      formData.append("student_id", s.id);
      formData.append("exam_id", selectedExam);
      formData.append("marks", s.marks);

      fetch("http://localhost/exam/saveMarks.php", {
        method: "POST",
        body: formData
      })
      .then(res => res.json())
        .then(data => {
          console.log("Saved:", s.id, data);
        })
        .catch(err => console.log(err));
    });

    alert("All Marks Submitted ✅");
  };

//   const updateMarks = (studentId, marks) => {
//      console.log("Sending:", studentId, marks); 
//   const formData = new FormData();
//   formData.append("student_id", studentId);
//   formData.append("exam_id", selectedExam);
//   formData.append("marks", marks);

//   fetch("http://localhost/exam/saveMarks.php", {
//     method: "POST",
//     body: formData
//   })
//     .then(res => res.json())
//     .then(data => {
//      console.log("Response:", data); 
//       if (data.status === "success") {
//         alert("Marks Updated ✅");
//       } else {
//         alert("Error ❌");
//       }
//     });
// };

  // save marks
  // const saveMarks = (studentId, marks) => {
  //   const formData = new FormData();
  //   formData.append("student_id", studentId);
  //   formData.append("exam_id", selectedExam);
  //   formData.append("marks", marks);

  //   fetch("http://localhost/exam/saveMarks.php", {
  //     method: "POST",
  //     body: formData
  //   })
  //     .then(res => res.json())
  //     .then(data => {
  //       if (data.status === "success") {
  //         alert("Marks Saved");
  //       }
  //     });
  // };

  return (
     <div className="card p-3">

      <h4>Enter Marks</h4>

        {/* 🔽 Top Section */}
      <div className="row mb-3">

<div className="col">
    <label>Select Exam</label>
      {/* Select Exam */}
      <select className="form-control mb-3" 
      value={selectedExam} onChange={(e) => handleExamChange(e.target.value)
        
      }>
        <option value="">Select Exam</option>
         {exams && exams.length > 0 ? (
        exams.map(e => (
          <option key={e.id} value={e.id}>
            {e.exam_name} ({e.subject_name})

          </option>
        ))
     ): (
          <option disabled>No Exams Found</option>
     )}
      </select>
</div>

 <div className="col">
    <label>Select Subject</label>
    <select className="form-control" value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
      <option>{selectedSubject || "Select Subject"}</option>
      {subjects.map((s, i) => (
        <option key={i} value={s}>{s}</option>
      ))}
    </select>
  </div>

<div className="col d-flex align-items-end">
          <button className="btn btn-success" onClick={loadStudents}>
            Load Students
          </button>
        </div>

      </div>

      {/* Students Table */}
      <table className="table mt-3">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Student Name</th>
            <th>Marks (Out of 100)</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, i) => (
      <tr key={i}>
         <td>{s.roll_no || "N/A"}</td>
        <td>{s.name}</td>
              <td>
                <input type="number"
                className="form-control"
            value={s.marks || ""}
            onChange={(e) => handleMarksChange(s.id, e.target.value)} />
              </td>
        
              <td>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => updateSingleMarks(s.id, s.marks)}
                >
                  Save
                </button>
              </td>

            </tr>
            
          ))}
          </tbody>
      </table>
          


 {/* Submit Button */}
      <button className="btn btn-primary mt-3" onClick={submitAllMarks}>
        Submit All Marks
      </button>

    </div>
  );
}

export default MarksEntry;