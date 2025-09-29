import { useEffect, useState } from "react";
import AddForm from './AddForm';
import EditForm from './EditForm';
import DeleteForm from './DeleteForm';


function Main({action}){
  //Create a localStorage or enter the existing local storage
    const [students,setStudents]=useState(()=>{
        const saved=localStorage.getItem("students");
        return saved?JSON.parse(saved):[];
    });
    
    const [filterGrade,setFilterGrade]=useState("");
    useEffect(()=>{
        localStorage.setItem("students",JSON.stringify(students));
    },[students]);

    //Add
    const addStudent = (newStudent) => {
  setStudents((prev) => {
    const exists = prev.some(
      (s) => s.name.toLowerCase() === newStudent.name.toLowerCase()
         );
        if (exists) {
         alert("❌ Student with this name already exists!");
         return prev;
      }
         return [...prev, newStudent]; 
      });
    };
    //Update
    const updateStudent=(name,updated)=>
        setStudents((prev)=>
        prev.map((s)=>(s.name===name?updated:s))
        );  
    //Delete
    const deleteStudent = (name) =>
       setStudents((prev) => prev.filter((s) => s.name.toLowerCase() !== name.toLowerCase()));
 
    
    //Filter by Grade
    const filteredStudents=filterGrade
    ?students.filter(
        (s)=>s.grade.toLowerCase()===filterGrade.toLowerCase()
    )
    :students;


    return(
        <div className="p-4">
      <h4>Students List</h4>

      <input
        type="text"
        placeholder="Filter by grade"
        className="form-control w-25 mb-3"
        value={filterGrade}
        onChange={(e) => setFilterGrade(e.target.value)}
      />

      <table className="table table-bordered w-75">
        <thead>
          <tr>
            <th>Name</th>
            <th>Grade</th>
            <th>Attendance (%)</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.grade}</td>
              <td>{s.attendance}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {action === "add" && <AddForm onAdd={addStudent} />}
      {action === "edit" && (
        <EditForm students={students} onUpdate={updateStudent} />
      )}
      {action === "delete" && (
        <DeleteForm students={students} onDelete={deleteStudent} />
      )}
    </div>
  );

}

export default Main;