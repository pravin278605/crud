import api from "./api/axios";
import React, { useEffect, useState,lazy,Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
const Header = lazy(() => import("./components/Header"));
const Login = lazy(() => import("./components/Login"));
const Dashboard = lazy(() => import("./components/Dashboard"));
const StudentsList = lazy(() => import("./components/Studentlist"));
const Students = lazy(() => import("./components/Students"));
const Editstudent = lazy(() => import("./components/Editstudent"));
const Document = lazy(() => import("./components/Document"));
const DocumentUpload = lazy(() => import("./components/DocumentUpload"));
//const test = lazy(()=> import("./components/test"));

function App() {
  
  const [isLoggedIn,setIsLoggedIn] = useState(null);  
  const checkSession = async() => {
      const res = await api.get('http://localhost:3000/session', { withCredentials: true });      
      if(res.data.loggedIn) setIsLoggedIn(res.data.user);
  };
    useEffect(() => {
    checkSession();
  }, []);
    return (
    <div className="App">
      <Suspense fallback={<h2>Loading...</h2>}>
     <BrowserRouter>
       {isLoggedIn && <Header isLoggedIn={isLoggedIn}  setIsLoggedIn={setIsLoggedIn}/>} 
     <Routes>      
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/dashboard" />
            ) : (
              <Login onLogin={() => setIsLoggedIn(true)} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/" />}
        />   
        <Route
          path="/Students"
          element={isLoggedIn ? <StudentsList /> : <Navigate to="/" />}
        /> 
        <Route
          path="/students/add"
          element={isLoggedIn ? <Students /> : <Navigate to="/" />}
        />     
        <Route path="/students/edit/:id" 
          element={isLoggedIn ? <Editstudent /> : <Navigate to="/" />} 
        />  
        <Route
         path="/Document"
         element={isLoggedIn ? <Document/> : <Navigate to="/" />}
        />    
        <Route
         path="/document/add"
         element={isLoggedIn ? <DocumentUpload/> : <Navigate to="/" />}
        />    
     </Routes>
    </BrowserRouter>
    </Suspense>
    </div>
  );
}
export default App;
