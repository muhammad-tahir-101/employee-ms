import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const AddEmployee = () => {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    password: "",
    salary: "",
    address: "",
    category_id: "",
    image: "",
  });

  const [category, setCategory] = useState([]);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/auth/category")
      .then((result) => {
        if (result.data.Status) {
          setCategory(result.data.Result);
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // for image uploading
    // const formData = new FormData();
    // formData.append('name', employee.name);
    // formData.append('email', employee.email);
    // formData.append('password', employee.password);
    // formData.append('address', employee.address);
    // formData.append('salary', employee.salary);
    // formData.append('category_id', employee.category_id);
    // formData.append('image', employee.image);

    const formData = new FormData();
    Object.keys(employee).forEach((key) => {
      formData.append(key, employee[key]);
    });



    axios.post('http://localhost:3000/auth/add_employee', formData)
    .then(result => {
      if(result.data.Status) {
                navigate("/dashboard/employee")
            }else {
                alert(result.data.Error)
            }
    })
    .catch(err => console.log(err))
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">

        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 p-4 rounded-4">

            <h3 className="text-center mb-4">Add Employee</h3>

             <form onSubmit={handleSubmit} className="row g-3">

               {/* Name */}
              <div className="col-12">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  placeholder="Enter name"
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
                  placeholder="Enter email"
                  onChange={(e) =>
                    setEmployee({ ...employee, email: e.target.value })
                  }
                />
              </div>

               {/* Password */}
              <div className="col-12 col-md-6">
                <label htmlFor="password" className="form-label">Password</label>
                <input
                  type="password"
                  id="password"
                  className="form-control"
                  placeholder="Enter password"
                  autoComplete="new-password"
                  onChange={(e) =>
                    setEmployee({ ...employee, password: e.target.value })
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
                  placeholder="Enter salary"
                  onChange={(e) =>
                    setEmployee({ ...employee, salary: e.target.value })
                  }
                />
              </div>

                {/* Address */}
              <div className="col-12">
                <label htmlFor="address" className="form-label">Address</label>
                <input
                  type="text"
                  id="address"
                  className="form-control"
                  placeholder="Enter address"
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

              {/* Image Upload */}
              <div className="col-12">
                <label className="form-label">Upload Image</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) => {
                    setEmployee({ ...employee, image: e.target.files[0] });
                    setPreview(URL.createObjectURL(e.target.files[0]));
                  }}
                />
              </div>

               {/* Image Preview */}
              {preview && (
                <div className="col-12 text-center">
                  <img
                    src={preview}
                    alt="preview"
                    className="img-fluid rounded-circle mt-2"
                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                  />
                </div>
              )}

              {/* Button */}
              <div className="col-12">
                <button className="btn btn-primary w-100 py-2">
                  Add Employee
                </button>
              </div>

             </form>
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default AddEmployee;
