import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'


const EditEmployee = () => {
    const {id}= useParams();   // to take id from the url

     const [employee, setEmployee] = useState({
        name: "",
        email: "",
        salary: "",
        address: "",
        category_id: "",
      });

  const [category, setCategory] = useState([]);
  const navigate= useNavigate();


      useEffect(() => {
   fetchData();
  }, []);


  const fetchData = () => {
    // categories
    axios.get("http://localhost:3000/auth/category")
      .then(result => {
        if (result.data.Status) {
          setCategory(result.data.Result);
        }
      });

    // employee data
    axios.get("http://localhost:3000/auth/employee/" + id)
      .then(result => {
        const emp = result.data.Result[0];
        setEmployee({
          name: emp.name,
          email: emp.email,
          address: emp.address,
          salary: emp.salary,
          category_id: emp.category_id
        });
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.put("http://localhost:3000/auth/edit_employee/" + id, employee)
      .then(result => {
        if (result.data.Status) {
          navigate("/dashboard/employee");
        } else {
          alert(result.data.Error);
        }
      });
  };


  return (
     <div className="container mt-4">
      <div className="row justify-content-center">

        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 p-4 rounded-4">

            <h3 className="text-center mb-4">Edit Employee</h3>

            <form onSubmit={handleSubmit} className="row g-3">

              {/* Name */}
              <div className="col-12">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  value={employee.name}
                  onChange={(e) =>
                    setEmployee({ ...employee, name: e.target.value })
                  }
                />
              </div>

              {/* Email */}
              <div className="col-12">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  value={employee.email}
                  onChange={(e) =>
                    setEmployee({ ...employee, email: e.target.value })
                  }
                />
              </div>

              {/* Salary */}
              <div className="col-12 col-md-6">
                <label htmlFor="salary" className="form-label">Salary</label>
                <input
                  type="number"
                  id="salary"
                  className="form-control"
                  value={employee.salary}
                  onChange={(e) =>
                    setEmployee({ ...employee, salary: e.target.value })
                  }
                />
              </div>

              {/* Address */}
              <div className="col-12 col-md-6">
                <label htmlFor="address" className="form-label">Address</label>
                <input
                  type="text"
                  id="address"
                  className="form-control"
                  value={employee.address}
                  onChange={(e) =>
                    setEmployee({ ...employee, address: e.target.value })
                  }
                />
              </div>

              {/* Category */}
              <div className="col-12">
                <label htmlFor="category" className="form-label">Category</label>
                <select
                  id="category"
                  className="form-select"
                  value={employee.category_id}
                  onChange={(e) =>
                    setEmployee({ ...employee, category_id: e.target.value })
                  }
                >
                  <option value="">Select Category</option>
                  {category.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Button */}
              <div className="col-12">
                <button className="btn btn-primary w-100 py-2">
                  Update Employee
                </button>
              </div>

            </form>

          </div>
        </div>
        </div>
    </div>
  )
}

export default EditEmployee