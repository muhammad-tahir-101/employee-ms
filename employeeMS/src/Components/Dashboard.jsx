 import React, { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import "bootstrap-icons/font/bootstrap-icons.css"
import axios from 'axios';


const Dashboard = () => {
  const navigate = useNavigate();
   const [sidebarOpen, setSidebarOpen] = useState(false)
  axios.defaults.withCredentials = true

  const handleLogout = ()=> {
    axios.get("http://localhost:3000/auth/logout")
    .then(result => {
      if(result.data.Status){
        localStorage.removeItem("valid")
        setSidebarOpen(false)
        navigate("/")
      }
    })
  }

  const handleLinkClick = () => {
  setSidebarOpen(false)
}

  return (
     <div className="d-flex">

      {/* Sidebar */}
      <div className={`bg-dark text-white p-3 position-fixed vh-100 sidebar ${sidebarOpen ? "open" : ""}`} style={{ width: '250px', zIndex: 1000 }}>
        
        <h4 className="text-center mb-4">Code With Tahir</h4>

        <ul className="nav flex-column">

          <li className="nav-item">
            <NavLink to="/dashboard" className="nav-link text-white m-2" onClick={handleLinkClick}>
              <i className="bi bi-speedometer2 me-2"></i> Dashboard
            </NavLink>
          </li>
 
          <li className="nav-item">
            <NavLink to="/dashboard/employee" className="nav-link text-white m-2" onClick={handleLinkClick}>
              <i className="bi bi-people me-2"></i> Employees
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/dashboard/category" className="nav-link text-white m-2" onClick={handleLinkClick}>
              <i className="bi bi-columns me-2"></i> Category
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/dashboard/profile" className="nav-link text-white m-2" onClick={handleLinkClick}>
              <i className="bi bi-person me-2"></i> Profile
            </NavLink>
          </li>

          <li className="nav-item mt-3">
            <button onClick={handleLogout} className="btn btn-danger w-100">
              <i className="bi bi-power me-2"></i> Logout
            </button>
          </li>

        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1" style={{ marginLeft: '250px' }}>

        {/* Top Navbar */}
        <div className="d-flex justify-content-between align-items-center bg-white shadow-sm p-3">
          <button className="btn btn-outline-dark d-md-none" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <i className="bi bi-list"></i>
          </button>

          <h5 className="m-0">Employee Management System</h5>
        </div>

        {/* Page Content */}
        <div className="p-4">
          <Outlet />
        </div>

      </div>
      </div>
  )
}

export default Dashboard