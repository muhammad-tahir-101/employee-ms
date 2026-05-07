import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/auth/admin_profile")
      .then((result) => {
        if (result.data.Status) {
          setAdmin(result.data.Result[0]);
        } else {
          setAdmin(null);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    axios.get("http://localhost:3000/auth/logout").then((result) => {
      if (result.data.Status) {
        localStorage.removeItem("valid");
        navigate("/");
      }
    });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h5>Loading...</h5>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h5>Profile not found</h5>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="p-3 text-center shadow-sm bg-white">
        <h4>Admin Profile</h4>
      </div>

      {/* Profile Card */}
      <div className="d-flex justify-content-center mt-4">
        <div
          className="card shadow-lg border-0 p-4 rounded-4 text-center w-100"
          style={{ maxWidth: "400px" }}
        >
          {/* Image */}
          <img
            src={
              admin.image
                ? `http://localhost:3000/Images/${admin.image}`
                : "/images/default-profile.png"
            }
            alt="admin"
            className="rounded-circle mx-auto mb-3"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />

          {/* Details */}
          <h4 className="mb-2">{admin.name}</h4>
          <p className="text-muted mb-1">{admin.email}</p>
          <h5 className="mb-3">
            {admin.role
              ? admin.role.charAt(0).toUpperCase() + admin.role.slice(1)
              : "Admin"}
          </h5>

          {/* Buttons */}
          <div className="d-grid gap-2">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/dashboard/edit_profile")}
            >
              Edit Profile
            </button>
            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
