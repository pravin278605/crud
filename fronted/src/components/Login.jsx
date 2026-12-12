import React, { useState ,useCallback} from 'react';
import api from '../api/axios';
import { useNavigate } from "react-router-dom";
import './Login.css';
  const Login = ({onLogin }) => {
    const [loginData, setLoginData] = useState({
      email   : "",
      password: "",
    });
    const [errors, setErrors] = useState({});  
    const navigate = useNavigate();

    const handleChange = async (e) => {
      setLoginData({ ...loginData, [e.target.name]: e.target.value });
      if (errors[e.target.name]) {
        setErrors({
          ...errors,
          [e.target.name]: undefined
        });
      }
    };



    
  const handleSubmit = useCallback( async (e) => {
    e.preventDefault();
    try {
     await api.post(
        "http://localhost:3000/login", 
        {
          email   : loginData.email,
          password: loginData.password,
        },
        { withCredentials: true }
      );
      onLogin(); // set login state
      navigate('/dashboard');
    } catch (error) {      
      if (error.response && error.response.data.errors) {
          const errorObj = {};
          error.response.data.errors.forEach((err) => {
          errorObj[err.path] = err.msg;
        });       
          setErrors(errorObj);
      }
    }
  },[loginData,navigate,onLogin]);
  return (    
    <div className="login-background d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow-lg rounded" style={{ width: "100%", maxWidth: "400px" }}>
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="text"
              name="email"
              value={loginData.email}
              onChange={handleChange}
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="Enter email"/>
            <div className="error">{errors.email || "\u00A0"}</div>
          </div>
          
                 
                   
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
    className={`form-control ${errors.password ? "is-invalid" : ""}`}
              placeholder="Enter password"              
            />
  <div className="error">
    {errors.password || "\u00A0"}
  </div>
 

          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  );
};
export default Login
