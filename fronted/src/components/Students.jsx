import React, { useState , useEffect} from "react";
import api from '../api/axios';
import { useNavigate } from "react-router-dom";

const Students = () => {
  const [student, setStudent] = useState({
    roll_no   : "",
    first_name: "",
    last_name : "",
    dob       : "",
    class_id  : "",
    gender    : "",
    mobile    : "",
    email     : "",
    address   : "",
  });
  const [errors, setErrors] = useState({});
  const [classs,setClasss]  = useState([]);
  const [selectedclass,setSelectedclass] = useState([]);
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: undefined
      });
    }
  };
  const selecthandlechnage = (e) => {
      setSelectedclass({ ...selectedclass,[e.target.name]: e.target.value});
      if (errors[e.target.name]) {
        setErrors({
          ...errors,
          [e.target.name]: undefined
        });
    }
  };
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();      
    try{
      await api.post(
        "http://localhost:3000/students/add",
        {
          roll_no   :student.roll_no,
          class_id  :selectedclass.class_id,
          gender    :selectedclass.gender,
          first_name:student.first_name,
          last_name :student.last_name,
          dob       :student.dob,
          mobile    :student.mobile,
          address   :student.address,
          email     :student.email,
        }
      );
      navigate('/students');

    }catch(error){
      if (error.response && error.response.data.errors) {
          const errorObj = {};
          error.response.data.errors.forEach((err) => {
          errorObj[err.path] = err.msg;
        });       
          setErrors(errorObj);
      }
    }
  };
  useEffect(() => {
     api.get('http://localhost:3000/sclass')
     .then((response) => {
        setClasss(response.data);
     })
     .catch((error) => {
        console.error("Error fetching students:", error);
     });
  },[]);
 
  return (
    <div className="container mt-4">
        <h4 className="text-center mb-4">Add Student</h4>
        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
              <div className="col-md-4">
                  <label className="form-label">Student Roll No aryans.</label>
                  <input
                  type="text"
                  className={`form-control form-control-sm w-50 ${errors.roll_no ? "is-invalid" : ""}`}
                  name="roll_no"
                  value={student.roll_no}
                  onChange={handleChange}
                  placeholder="Enter student Roll No"                  
                />
              {errors.roll_no && (<div className="error">{errors.roll_no || "\u00A0"}</div>)}
              </div>
              <div className="col-md-4">
                <label className="form-label">Select Course</label>
                <select
                  className={`form-select form-control-sm w-50 ${errors.roll_no ? "is-invalid" : ""}`}
                  name="class_id"
                  value={selectedclass.class_id}
                  onChange={selecthandlechnage}>        
                          <option value="">Select Class</option>
                          {classs.map((clas) => (
                            <option key={clas.id} value={clas.id}>{clas.name}</option>
                          ))} 
                </select>
                <div className="error">{errors.class_id || "\u00A0"}</div>
              </div>  
            <div className="col-md-4">
                <label className="form-label" >First Name</label>
                <input
                  type="text"
                  className={`form-control form-control-sm w-50 ${errors.first_name ? "is-invalid" : ""}`}
                  name="first_name"
                  value={student.first_name}
                  onChange={handleChange}
                  placeholder="Enter student First name"
                  
                />
              {errors.first_name && (<div className="error">{errors.first_name || "\u00A0"}</div>)}
            </div>              
          </div>
          <div className="row mb-3">             
              <div className="col-md-4">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  className={`form-control form-control-sm w-50 ${errors.last_name ? "is-invalid" : ""}`}
                  name="last_name"
                  value={student.last_name}
                  onChange={handleChange}
                  placeholder="Enter student Last Name"                  
                />
              {errors.last_name && (<div className="error">{errors.last_name || "\u00A0"}</div>)}
              </div>
              <div className="col-md-4">
                <label className="form-label">Gender</label>
                <select
                 className={`form-control form-control-sm w-50 ${errors.gender ? "is-invalid" : ""}`}

                  name="gender"
                  value={selectedclass.gender}
                  onChange={selecthandlechnage}
                  >        
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>    
                </select>
              {errors.gender && (<div className="error">{errors.gender || "\u00A0"}</div>)}

              </div>   
 
                <div className="col-md-4">
                  <label className="form-label">Date Of Birth</label>
                  <input
                    type="date"
                    className="form-control"
                    style={{ width: "180px" }}
                    name="dob"
                    value={student.dob}
                    onChange={handleChange}
                    placeholder="Enter email"
                    
                  />
                </div>
          </div>
          
          <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label">Mobile No</label>
                <input
                  type="text"
                  className="form-control form-control-sm w-50"
                  name="mobile"
                  value={student.mobile}
                  onChange={handleChange}
                  placeholder="Enter Mobile no"
                  
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Address</label>
                <textarea name="address" value={student.address} onChange={handleChange}></textarea>
               </div>
                <div className="col-md-4">
                <label className="form-label">Email</label>
                <input
                  type="text"
                  className="form-control form-control-sm w-50"
                  name="email"
                  value={student.email}
                  onChange={handleChange}
                  placeholder=""                  
                />
              </div> 
          </div>         
          <div >
              <button type="submit" className="btn btn-primary mt-7">
                Save
              </button>
          </div>
        </form>      
    </div>
  );
}
export default Students
