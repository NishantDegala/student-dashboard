import { useState } from "react";

function DeleteForm({ students, onDelete }) {
  const [searchName, setSearchName] = useState("");

  const handleDelete = () => {
    const exists = students.find(
      (s) => s.name.toLowerCase() === searchName.toLowerCase()
    );
    if (!exists) return alert("Student not found");
    if (window.confirm(`Delete ${searchName}?`)) {
      onDelete(searchName);
      setSearchName("");
    }
  };

  return (
    <div className="mt-4 w-50">
      <h5>Delete Student</h5>
      <input
        className="form-control mb-2"
        placeholder="Enter name"
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
      />
      <button className="btn btn-danger" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
}

export default DeleteForm;
