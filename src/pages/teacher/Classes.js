import React,{useEffect,useState} from "react";
import "./Classes.css";
import { useNavigate } from "react-router-dom";

function Classes() {
  const navigate = useNavigate();
  const [classes,setClasses]=useState([]);
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedClassName, setSelectedClassName] = useState("");

const user = JSON.parse(localStorage.getItem("user"))|| {};

   useEffect(() => {
     console.log("User:", user);
    fetch(`http://localhost/exam/getClasses.php?teacher_id=${user.id}`)
      .then(res => res.json())
      .then(data => {
        console.log("Classes API:", data);
        if (data.status === "success") {
          setClasses(data.data);
        }else {
        console.log("No classes found");
      }
      })
      .catch(err => console.error(err));

  }, []);

   const handleManage = (classId,className) => {
      console.log("Clicked class:", classId); 

    setSelectedClass(classId);
    setSelectedClassName(className);

     fetch(`http://localhost/exam/getStudents.php?class_id=${classId}`)
      .then(res => res.json())
      .then(data => {
      console.log("FULL RESPONSE:", data); // debug
       if (data.status === "success") {
    setStudents(data.data);
  } else {
    setStudents([]);
  }
    })
    .catch(err => console.error(err));
};


  return (
    <div>
      <h4 style={{ marginTop: "20px" }}>My Classes</h4>

      <div className="class-grid">
        {classes.map((cls) => (
        <div className="class-card" key={cls.id}>
          <h5 className="class-title">{cls.class_name}</h5>
          <p className="class-subject">
            📘 {cls.subject}
          </p>
           <p className="class-students">
            👨‍🎓 Students: {cls.students}
          </p>
          <button onClick={() => handleManage(cls.id,cls.class_name)} className="btn btn-primary btn-sm">Manage</button>
        </div>
        ))}
      </div>
      {selectedClass && (
  <div className="card p-3 mt-4">
    <h5>Students List-{selectedClassName}</h5>

    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>

      <tbody>
        {students.length > 0 ? (
          students.map((s, index) => (
            <tr key={index}>
              <td>{s.name}</td>
              <td>{s.email}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="2">No students found</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
)}
    </div>
  );
}

export default Classes;