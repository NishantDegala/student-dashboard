import { useState } from "react";

function AddForm({ onAdd }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [attendance, setAttendance] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !grade || !attendance) return;
    onAdd({ name, grade, attendance });
    setName("");
    setGrade("");
    setAttendance("");
  };

  return (
    <form className="mt-4 w-50" onSubmit={handleSubmit}>
      <h5>Add Student</h5>
      <input
        className="form-control mb-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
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
      <button className="btn btn-success">Add</button>
    </form>
  );
}

export default AddForm;
