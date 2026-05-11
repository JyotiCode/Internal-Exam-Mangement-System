import React, { useEffect, useState } from "react";

function Messages() {

  const user = JSON.parse(localStorage.getItem("user")) || {};


  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [search, setSearch] = useState("");

  console.log("Students State:", students);

  // ✅ Load Students
  useEffect(() => {
    // fetch(`http://localhost/exam/getAllstudents.php?class_id=1`)
    fetch("http://localhost/exam/getAllStudents.php")
      .then(res => res.json())
      .then(data => {
        console.log("Students:", data);
        
        if (data.status === "success") {
          setStudents(data.data);
        }else {
        setStudents([]);
      }
      })
       .catch(err => console.log(err));
  }, []);

  // ✅ Load Messages
  const loadMessages = (studentId) => {

      if (!studentId) return;
    setSelectedStudent(studentId);

    fetch(`http://localhost/exam/getMessages.php?student_id=${studentId}`)
      .then(res => res.json())
      .then(data => {
         console.log("Messages:", data);
        if (data.status === "success") {
          setChat(data.data);
        }
        else {
        setChat([]);
      }
      })
       
    .catch(err => {
      console.log("Fetch Error:", err);
    })
  };

  // ✅ Send Message
  const sendMessage = () => {

    if (!message) {
      alert("Enter message");
      return;
    }

    const formData = new FormData();
    formData.append("teacher_id", user.id);
    formData.append("student_id", selectedStudent);
    formData.append("message", message);

    fetch("http://localhost/exam/sendMessage.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setMessage("");
          loadMessages(selectedStudent); // refresh chat
        }
      });
  };

  return (
    <div className="card p-3">

      <h4>Messages</h4>

      {/* Select Student */}
      <select
        className="form-control mb-3"
        value={selectedStudent}
        onChange={(e) => loadMessages(e.target.value)}
      >
        <option value="">Select Student</option>

        {students.length > 0 ? (
    students.map((s) => (
      <option key={s.id} value={s.id}>
        {s.name} (Roll: {s.roll_no || "N/A"})
      </option>
        ))
      ): (
        <option disabled>No Students Found</option>
      )}
      </select>

<input
  type="text"
  className="form-control mb-2"
  placeholder="Search Student..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

      {/* Chat Box */}

<div style={{ border: "1px solid #ccc", maxHeight: "150px", overflowY: "auto" }}>
  {students
    .filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase())
    )
    .map(s => (
      <div
        key={s.id}
        style={{ padding: "5px", cursor: "pointer" }}
        onClick={() => {
          setSelectedStudent(s.id);
          setSearch(s.name);
          loadMessages(s.id);
        }}
      >
        {s.name} (Roll: {s.roll_no || "N/A"})
      </div>

      // <div style={{ height: "200px", overflowY: "auto", border: "1px solid #ccc", padding: "10px" }}>
      //   {chat.map((c, i) => (
      //     <div key={i}>
      //       <b>{c.sender}:</b> {c.message}
      //     </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="mt-3 d-flex">
        <input
          type="text"
          className="form-control"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button className="btn btn-primary ms-2" onClick={sendMessage}>
          Send
        </button>
      </div>

    </div>
  );
}

export default Messages;