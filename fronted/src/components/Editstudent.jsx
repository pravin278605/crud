import React, { useState , useEffect} from "react";
import api from '../api/axios';
import { useParams, useNavigate } from "react-router-dom";
  const Editstudent = () => {
  const { id } = useParams();
  const [student, setStudent] = useState({
    roll_no: "",
    first_name: "",
    last_name: "",
    dob: "",
    class_id: "",
    gender: "",
    mobile: "",
    email: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const [classs,setClasss]  = useState([]);  
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
    if(errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: undefined
      });
    }
  };
  const [loading,Setloding] =useState(false);

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    Setloding(true);
    e.preventDefault();      
    try{
        const formData={
          roll_no:student.roll_no,
          class_id:student.class_id,
          gender:student.gender,
          first_name:student.first_name,
          last_name:student.last_name,
          dob:student.dob,
          mobile:student.mobile,
          address:student.address,
          email:student.email,
        };
          
        await api.put( `http://localhost:3000/students/${id}`,formData,
            { headers: { "Content-Type": "application/json" } }
        );
        await new Promise((resolve) => setTimeout(resolve, 1000));
        navigate('/students');
    }catch(error){
      if(error.response && error.response.data.errors) {
          const errorObj = {};
          error.response.data.errors.forEach((err) => {
            errorObj[err.path] = err.msg;
        });       
        setErrors(errorObj);
      }
    }
    finally{
      Setloding(false);
    }
  };
  
  const handleClick = () =>{
    navigate('/students')
  }
  useEffect(() => {     
    api.get(`http://localhost:3000/students/edit/${id}`)
     .then((response) => {
      const data = response.data;
      if(data.dob) 
        data.dob = data.dob.split("T")[0];
        setStudent(data);     })
     .catch((error) => {
        console.error("Error fetching students:", error);
     });     
    api.get('http://localhost:3000/sclass')
     .then((response) => {
        setClasss(response.data);
     })
     .catch((error) => {
        console.error("Error fetching students:", error);
     });
  },[id]); 
 return (
    <div className="container mt-5">
        <h3 className="text-center mb-4">Update Student <button onClick={handleClick}  className="btn btn-primary w-8">Back</button></h3> 
        <form >
          <div className="row mb-3">
              <div className="col-md-4">
                  <label className="form-label">Student Roll No.</label>
                  <input
                  type="text"
                  className="form-control form-control-sm w-50"
                  name="roll_no"
                  value={student.roll_no || ""}
                  onChange={handleChange}
                  placeholder="Enter student Roll No"                  
                />
                {errors.roll_no && (<div className="text-danger">{errors.roll_no}</div>)}
              </div>
              <div className="col-md-4">
                <label className="form-label">Select Course</label>
                <select
                  className="form-select" style={{ width: "250px" }}
                  name="class_id"
                  value={student.class_id || ""}
                  onChange={handleChange}>        
                      <option value="">Select Class</option>
                          {classs.map((clas) => (
                            <option key={clas.id} value={clas.id}>{clas.name}</option>
                          ))} 
                </select>
              {errors.class_id && (<div className="text-danger">{errors.class_id}</div>)}
              </div>  
 
          </div>
          <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  className="form-control form-control-sm w-50"
                  name="first_name"
                  value={student.first_name || ""}
                  onChange={handleChange}
                  placeholder="Enter student First name"
                  
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  className="form-control form-control-sm w-50"
                  name="last_name"
                  value={student.last_name || ""}
                  onChange={handleChange}
                  placeholder="Enter student Last Name"
                  
                />
              </div>
          </div>
          <div className="row mb-3">
            <div className="col-md-4">
                <label className="form-label">Gender</label>
                <select
                  className="form-select" style={{ width: "250px" }}
                  name="gender"
                  value={student.gender || ""}
                  onChange={handleChange}>        
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>    
                </select>
              </div>   
 
                <div className="col-md-4">
                  <label className="form-label">Date Of Birth</label>
                  <input
                    type="date"
                    className="form-control"
                    style={{ width: "180px" }}
                    name="dob"
                    value={student.dob || ""}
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
                  value={student.mobile || ""}
                  onChange={handleChange}
                  placeholder="Enter Mobile no"                  
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Address</label>
                <textarea name="address" value={student.address || ""} onChange={handleChange}></textarea>
               </div> 
          </div>
          <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label">Email</label>
                <input
                  type="text"
                  className="form-control form-control-sm w-50"
                  name="email"
                  value={student.email || ""}
                  onChange={handleChange}
                  placeholder=""
                  
                />
              </div> 
          </div>         
          <div>
               <button  onClick={handleSubmit} className="btn btn-primary w-10" disabled={loading}>
                  {loading ? "⏳ Saving..." : "Update Student"}

              </button> 
              {/* <button type="sybmit" className="btn">Update student</button> */}
          </div>
        </form>
      
    </div>
  );
}

export default Editstudent
