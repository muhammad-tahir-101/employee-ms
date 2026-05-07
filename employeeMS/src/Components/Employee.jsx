import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


const Employee = () => {
  const [employee, setEmployee] = useState([]);
  const navigate= useNavigate();

  // Fetch employee
  useEffect(() => {
  fetchEmployees();
  }, []);

    const fetchEmployees = () => {
    axios
      .get("http://localhost:3000/auth/employee")
      .then((result) => {
        if (result.data.Status) {
          setEmployee(result.data.Result);
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => console.log(err));
  };

  const handleDelete =(id) => {
    axios.delete("http://localhost:3000/auth/delete_employee/"+id)
    .then(result => {
      if(result.data.Status){
         setEmployee(employee.filter((e) => e.id !== id));
      } else {
        alert(result.data.Error)
      }
    })
  }

  return (
    <div className="container-fluid px-3 px-md-5 mt-3">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-3">
        <h3 className="mb-2 mb-md-0">Employee List</h3>

        <Link to="/dashboard/add_employee" className="btn btn-success">
          + Add Employee
        </Link>
      </div>

      <div className="table-responsive shadow-sm rounded">
        <table className="table table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Image</th>
              <th>Email</th>
              <th className="d-none d-md-table-cell">Address</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employee.map((e, index) => (
              <tr key={index}>
                <td>{e.name}</td>
                <td>
                  <img
                    src={`http://localhost:3000/Images/` + e.image}
                    alt=""
                    className="employee_img"
                  />
                </td>
                <td>{e.email}</td>
                {/* Hide on mobile */}
                <td className="d-none d-md-table-cell">{e.address}</td>
                <td>{e.salary}</td>
                <td>
                  <div>
                     <Link
                      to={`/dashboard/edit_employee/` + e.id}
                      className="btn btn-info btn-sm me-2"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(e.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {employee.length === 0 && (
        <div className="text-center mt-4 text-muted">
          No employees found
        </div>
      )}

    </div>
  );
};

export default Employee;
