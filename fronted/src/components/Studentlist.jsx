import React, { useState , useEffect,useCallback} from "react";
import { Link } from "react-router-dom";
import api from '../api/axios'
import { useNavigate } from 'react-router-dom';

const Studentlist = () => {
    const navigate = useNavigate();
    const [student,setStudent] = useState([]);
    const handleAddStudent = () => {
    navigate('/students/add');
};
const [page, setPage] = useState(1);
const limit = 3;
const [totalPages, setTotalPages] = useState(1);
const handledelete = async (id) => {
if (!window.confirm("Are you sure?")) return;
      try{
        api.delete(`http://localhost:3000/students/${id}`);        
          setStudent(prev => prev.filter(s => s.id !== id));
      }
      catch{
        alert('Error in delete');
      }
};
const getStudent = useCallback( async()=>{
    api.get(`http://localhost:3000/students?page=${page}&limit=${limit}`)
         .then((response) => {            
            setStudent(response.data.students);
            setTotalPages(response.data.totalPages);

     })
     .catch((error) => {
            console.error("Error fetching students:", error);
     });
},[page]);
useEffect(()=> {
    getStudent();
  },[getStudent]);
    return (
    <div className="container mt-4">
      <div className="card shadow p-4">
       <div className="row mb-4">
    <div className="col text-center">
        <h3>Student List</h3>
    </div>
    <div className="col text-end">
        <button className="btn btn-primary" onClick={handleAddStudent}>Add Student</button>
    </div>
</div>
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Roll No</th>
                        <th>Name</th>
                        <th>DOB</th>
                        <th>Gender</th>
                        <th>Class ID</th>
                        <th>Email</th>
                        <th>Mobile No</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {student.map((stu) => (
                            <tr key={stu.id}>
                                <td>{stu.id}</td>
                                <td>{stu.roll_no}</td>
                                <td>{stu.name}</td>
                                <td>{new Date(stu.dob).toLocaleDateString('en-IN')}</td>
                                <td>{stu.gender}</td>
                                <td>{stu.class_name}</td> 
                                <td>{stu.email}</td>
                                <td>{stu.mobile}</td>
                                <td><Link to={`/students/edit/${stu.id}`} className="btn btn-success btn-sm">Edit</Link>
                                   &nbsp;<button className="btn btn-danger btn-sm" onClick={() => handledelete(stu.id)}>Delete</button></td> 
                                
                            </tr>
                    ))}
                </tbody>
        </table>
        <div className="d-flex justify-content-center mt-3">

    <button
        className="btn btn-secondary me-2"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
    >
        Previous
    </button>

    <span className="align-self-center">
        Page {page} of {totalPages}
    </span>

    <button
        className="btn btn-secondary ms-2"
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
    >
        Next
    </button>

</div>
     </div>
     </div>
  )
}
export default Studentlist
