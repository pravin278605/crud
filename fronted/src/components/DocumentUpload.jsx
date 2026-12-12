import React, { useState } from "react";
import api from '../api/axios';
//import { useNavigate } from "react-router-dom";
const DocumentUpload = () => {
  const [file, setFile] = useState(null);
    const [message, setMessage] = useState('');

    const handleChange = async (e) => {
    setFile(e.target.files[0]);
    }
    const handleSubmit = async(e) =>{
        e.preventDefault();
        const formData = new FormData();
        formData.append('file',file);

        try {
      const res = await api.post('http://localhost:3000/document/add', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage(res.data.message);
    } catch (err) {
     setMessage('Upload failed: ' + err.response.data.message);
     //console.log(err.response.data.message);

    }
  };
  return (
    <div>
        <h2>Upload File</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" onChange={handleChange} />
        <button type="submit">Upload</button>
      </form>
            <p>{message}</p>

    </div>
  )
}

export default DocumentUpload
