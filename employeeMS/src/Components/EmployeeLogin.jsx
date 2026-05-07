import React from "react";
import "./style.css";
import { useState } from "react";
import axios from "axios"
import { useNavigate } from "react-router-dom";

const EmployeeLogin = () => {
      const [values, setValues] = useState({
        email: '',
        password: ''
    });

    const [error, setError]= useState("");
    const [loading, setLoading] = useState(false);
    

    const navigate = useNavigate();
    axios.defaults.withCredentials=true;

    // handle form submition
    const handleSubmit =(event) => {
      event.preventDefault();

      if (!values.email || !values.password) {
      setError("All fields are required");
      return;
    }

    setLoading(true);

      axios.post('http://localhost:3000/employee/employee_login', values)
      .then(result => {
        if(result.data.loginStatus){
          localStorage.setItem("valid", true)
        navigate('/employee_detail/'+result.data.id)
        } else {
            setError(result.data.Error)
        }
      })
      .catch(() => setError("Something went wrong"))
      
    }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 loginPage">

      <div className="card shadow-lg border-2 p-4 rounded-4 w-100 loginForm" style={{ maxWidth: "400px" }}>

        <h3 className="text-center mb-3">Employee Login</h3>

        {/* Error */}
        {error && (
          <div className="alert alert-danger py-2 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              autoComplete="newe-email"
              value={values.email}
              onChange={(e) =>
                setValues({ ...values, email: e.target.value })
              }
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              autoComplete="new-password"
              value={values.password}
              onChange={(e) =>
                setValues({ ...values, password: e.target.value })
              }
            />
          </div>

          {/* Checkbox */}
          <div className="form-check mb-3">
            <input type="checkbox" className="form-check-input" id="terms" />
            <label className="form-check-label" htmlFor="terms">
              Agree to terms & conditions
            </label>
          </div>

          {/* Button */}
          <button
            className="btn btn-success w-100 py-2"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

      </div>

    </div>
  )
}

export default EmployeeLogin