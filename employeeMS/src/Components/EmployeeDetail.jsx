import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


const EmployeeDetail = () => {
    const [employee, setEmployee]= useState(null)
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/employee/detail/" + id)
      .then((result) => {
        setEmployee(result.data[0])
      })
      .catch((err) => console.log(err));
  }, []);

  const handleLogout =()=> {
    axios.get("http://localhost:3000/employee/logout")
    .then(result => {
        if(result.data.Status){
            localStorage.removeItem("valid")
            navigate('/')
        }
    })
  }

   if (!employee) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h5>Loading...</h5>
      </div>
    );
  }
  return (
    <div className="container-fluid">
        {/* Header */}
      <div className="p-3 text-center shadow-sm bg-white">
        <h4>Employee Management System</h4>
      </div>

         {/* Profile Card */}
      <div className="d-flex justify-content-center mt-4">
        <div className="card shadow-lg border-0 p-4 rounded-4 text-center w-100" style={{ maxWidth: "400px" }}>

          {/* Image */}
          <img
            src={`http://localhost:3000/Images/` + employee.image}
            alt="employee"
            className="rounded-circle mx-auto mb-3"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />

           {/* Details */}
          <h4 className="mb-2">{employee.name}</h4>
          <p className="text-muted mb-1">{employee.email}</p>
          <h5 className="mb-3">Rs {employee.salary}</h5>

          {/* Buttons */}
          <div className="d-grid gap-2">
            <button className="btn btn-primary">
              Edit Profile
            </button>

            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>

        </div>
      </div>
    </div>
  )
};

export default EmployeeDetail;
