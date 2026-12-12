import React, { useState } from "react";
import axios from 'axios';
import {useNavigate,Link} from 'react-router-dom';
  const Create = () => {
  const [studentInput,setStudent] = useState({
        name:'',        
        email: '',        
    });
  const navigate= useNavigate();
  const [message,setMessage] = useState("");
    const [loading,setLoading] = useState(false);
    
  const handleInput=(e)=>{
    setStudent({...studentInput,[e.target.name]:e.target.value});
  }
  const saveStudent = async (e) =>  {        
    e.preventDefault();
      setLoading(true);
    setMessage(""); 
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const data = {
      name:studentInput.name,            
      email:studentInput.email,            
    }
      //console.log(data);
      try{
        const res =  await axios.post(`http://localhost:3000/create`, data);
        setMessage(res.data.message);
      }catch(err){
        setMessage(err.response?.data?.message || "error ocurred");
      }       
  }
  return( 
    <div className="container mt-5">
      <div className="card shadow p-4">
        <div className="mb-3">
            {message && (
            <div
          style={{
            marginTop: "20px",
            padding: "10px",
            backgroundColor: "#d4edda",
            color: "#155724",
            border: "1px solid #c3e6cb",
            borderRadius: "5px",
          }}
        >
          {message}
        </div>
      )}
    </div>
        <form>
          <div className="form-group mb-3">
             <Link to={'/'} className="btn btn-primary btn-sm float-end">Back</Link>
            <label>Student Name</label>
            <input type="text"  name="name" onChange={handleInput} value={studentInput.name} className="form-control w-25" />
          </div>
          <div className="form-group mb-3">
            <label>Student Email</label>
            <input type="text" name="email" onChange={handleInput} value={studentInput.email}  className="form-control w-25" />
          </div>
          <div className="form-group mb-3">
            <button className="btn btn-primary" onClick={saveStudent} disabled={loading}>
            {loading ? "Saving..." : "Save Student"}
            </button> 
          </div> 
        </form>                                    
      </div>  
    </div>
  )
}
export default Create
