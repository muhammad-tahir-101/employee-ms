import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Start = () => {
    const navigate= useNavigate();
    const [loading, setLoading] = useState(true);

  useEffect(()=> {
    axios.get('http://localhost:3000/verify')
    .then(result => {
      if(result.data.Status){
        if(result.data.role === "admin"){
          navigate("/dashboard")
        }else{
          navigate("/employee_detail/"+result.data.id)
        }
      }
    })
    .catch(err => console.log(err) )
  },[]);

  return (
    <div className="d-flex justify-content-center align-items-center vh-100  loginPage">
     <div className="card shadow-lg border-2 p-4 rounded-4 w-100 loginForm" style={{ maxWidth: "400px" }}>
        
        <h3 className="text-center mb-4">Login As</h3>

        <div className="d-grid gap-3">

          <button
            className="btn btn-primary py-2"
            onClick={() => navigate("/employee_login")}
          >
             Employee Login
          </button>

          <button
            className="btn btn-success py-2"
            onClick={() => navigate("/adminlogin")}
          >
             Admin Login
          </button>

        </div>

      </div>
    </div>
  );
};

export default Start;
