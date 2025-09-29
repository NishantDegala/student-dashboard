import { useState } from "react";

function EditForm({ students, onUpdate }) {
  const [searchName, setSearchName] = useState("");
  const [found, setFound] = useState(null);
  const [grade, setGrade] = useState("");
  const [attendance, setAttendance] = useState("");

  const searchStudent = () => {
    const s = students.find(
      (st) => st.name.toLowerCase() === searchName.toLowerCase()
    );
    if (s) {
      setFound(s);
      setGrade(s.grade);
      setAttendance(s.attendance);
    } else {
      alert("Student not found");
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (found) {
      onUpdate(found.name, { name: found.name, grade, attendance });
      alert("Updated!");
    }
  };

  return (
    <div className="mt-4 w-50">
      <h5>Edit Student</h5>
      <input
        className="form-control mb-2"
        placeholder="Search by name"
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
      />
      <button className="btn btn-primary mb-3" onClick={searchStudent}>
        Search
      </button>

      {found && (
        <form onSubmit={handleUpdate}>
          <input
            className="form-control mb-2"
            placeholder="Grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          />
          <input
            className="form-control mb-2"
            placeholder="Attendance %"
            value={attendance}
            onChange={(e) => setAttendance(e.target.value)}
          />
          <button className="btn btn-warning">Update</button>
        </form>
      )}
    </div>
  );
}

export default EditForm;
