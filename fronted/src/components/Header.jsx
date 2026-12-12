import React, { useEffect, useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import api from "../api/axios";
const Header = ({ isLoggedIn, setIsLoggedIn }) => {
const [user, setUser] = useState(null);
const navigate = useNavigate();

const checkSession = async() => {
      const res = await api.get('http://localhost:3000/session', { withCredentials: true });      
      if(res.data.loggedIn) setUser(res.data.user);
  };
    useEffect(() => {
    checkSession();
  }, []);

  const handleLogout = async () => {
    try{
        await api.post("http://localhost:3000/logout", {}, { withCredentials: true });
        window.location.reload();
        navigate("/"); 
        setIsLoggedIn(null);
    }catch (err){
      console.error(err);
    }  
   };
  return (
    <header style={{ background: "#333", color: "#fff", padding: "10px 20px" }}>
         <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
           {/* Left side links */}
           <div>
             <Link
               to="/dashboard"
               style={{
                 color: "#fff",
                 marginRight: "15px",
                 textDecoration: "none",
                 fontWeight: "500",
               }}
             >
               Dashboard
             </Link>
              <Link to="/students" style={{ 
                  color: "#fff",
                 marginRight: "15px",
                 textDecoration: "none",
                 fontWeight: "500", }}>Student</Link>
              <Link to="/document" style={{ 
                  color: "#fff",
                 marginRight: "15px",
                 textDecoration: "none",
                 fontWeight: "500", }}>Document</Link>
                 <Link to="/test"></Link>
           </div>

          
           {/* Right side user info + logout */}
           <div style={{ display: "flex", alignItems: "center" }}>
             {isLoggedIn && (
               <>
                 <span style={{ marginRight: "15px" }}>👋 Hello, {user}</span>
                 <button
                   onClick={handleLogout}
                   style={{
                     background: "#dc3545",
                     border: "none",
                     padding: "6px 12px",
                     borderRadius: "5px",
                     color: "#fff",
                     cursor: "pointer",
                   }}
                 >
                   Logout
                 </button>
               </>
             )}
           </div>
         </nav>
       </header>
  );
};
export default Header;
