import React, { useEffect,useState } from "react";
import axios from 'axios';
import {useParams,useNavigate} from 'react-router-dom';
const Update = (props) => {
    const {id} = useParams();
    const[setInput,setName] = useState([]);
    const navigate= useNavigate();
    const featchData = () => {
        axios.get(`http://localhost:3000/update/${id}`)
        .then(res => {
            setName(res.data);
        });
    }
    useEffect(() => {
        featchData();
    },[]);
    const handleInput = (e) => {
        setName({...setInput,[e.target.name]:e.target.value});        
    }
    const updateStudentvalue=(e)=>{
        e.preventDefault();
        const data= {
            name:setInput.name,
            email:setInput.email,
        }
    axios.put(`http://localhost:3000/update/${id}`, data).then(res => {            
    if(res.data.success===true){
        alert(res.data.message)
        navigate('/');
    }
    });  
}           
    return (
       <div className="container mt-5">
      <div className="card shadow p-4">       
        <form onSubmit={updateStudentvalue}>
          <div className="form-group mb-3">
            <label>Student Name</label>
            <input type="text"  name="name" onChange={handleInput} value={setInput.name} className="form-control w-25" />
          </div>
          <div className="form-group mb-3">
            <label>Student Email</label>
            <input type="text" name="email" onChange={handleInput} value={setInput.email}  className="form-control w-25" />
          </div>
          <div className="form-group mb-3">
          {/* <button type="submit" className="btn btn-primary">Save Student</button> */}
          {/* <button className="btn btn-primary" onClick={saveStudent} disabled={loading}>

          {loading ? "Saving..." : "Save Student"}
          </button> */}
          <button className="btn btn-primary">submit</button>
          </div> 
        </form>                                    
      </div>  
    </div>
    )
}
export default Update
