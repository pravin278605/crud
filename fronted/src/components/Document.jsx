import React, { useState , useEffect} from "react";
import { Link } from "react-router-dom";
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

const Document = () => {
    const navigate = useNavigate();
    const handleDocument = () => {
    navigate('/document/add');
    };
  return (
     <div className="container mt-4">
      <div className="card shadow p-4">
       <div className="row mb-4">
    <div className="col text-center">
        <h3>Document List</h3>
    </div>
    <div className="col text-end">
        <button className="btn btn-primary" onClick={handleDocument}>Add Document</button>
    </div>
</div>
</div>
</div>
  )
}
export default Document
