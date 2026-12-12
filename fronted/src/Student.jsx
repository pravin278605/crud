import React,{useEffect,useState} from 'react';
import {Link} from 'react-router-dom';

import axios from 'axios';
const Student = () => {
 const [loading, setLoading] = useState(true);
    const [students, setStudents] = useState([]);

    useEffect(() => {
        const featchData= async () => {
            try{
                axios.get(`http://localhost:3000`).then(res=>{                    
                        setStudents(res.data) ;
                        setLoading(false);                                       
                });
            } catch(error){
                console.error('Error fetching data:', error);
            }
            finally{
                setLoading(false);
            }
        }
        featchData();
    }, []);
     if(loading)
    { 
        return <h4>Loading Student Data.......</h4>
    }
    else
    {
        var student_HTMLTABLE = "";       
        student_HTMLTABLE = students.map( (item, index) => {
            return (
                <tr key={index}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>                    
                    <td>{item.email}</td>
                    <td>
                        <Link to={`/update/${item.id}`} className="btn btn-success btn-sm">Edit</Link>
                    </td>
                    <td>
                
                    </td>
                    
                </tr>
            );
        });
    }
  return (
    <div>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <div className="card">
                            <div className="card-header">
                                <h4>Students Data
                                    <Link to={'/create'} className="btn btn-primary btn-sm float-end"> Add Student</Link>
                                </h4>
                            </div>
                            <div className="card-body">
                                
                                <table className="table table-bordered table-striped">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Name</th>                                           
                                            <th>Email Id</th>                                           
                                            <th>Edit</th>
                                            <th>Delete</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {student_HTMLTABLE}
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Student
