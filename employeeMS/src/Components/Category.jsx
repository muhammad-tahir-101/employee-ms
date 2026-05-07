import axios from "axios";
import  { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Category = () => {
  const [category, setCategory] = useState([]);

  useEffect(() => {
    fetchCategory();
  }, []);

    const fetchCategory = () => {
    axios.get("http://localhost:3000/auth/category")
      .then((result) => {
        if (result.data.Status) {
          setCategory(result.data.Result);
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => console.log(err));
  };

  return (
   <div className="container mt-4">

      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-3">
        <h3 className="mb-2 mb-md-0">Category List</h3>

        <Link to="/dashboard/add_category" className="btn btn-success">
          + Add Category
        </Link>
      </div>

      {/* Responsive Table */}
      <div className="table-responsive shadow-sm rounded">
        <table className="table table-hover align-middle mb-0">

          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Category Name</th>
            </tr>
          </thead>

          <tbody>
            {category.length > 0 ? (
              category.map((c, index) => (
                <tr key={c.id}>
                  <td>{index + 1}</td>
                  <td>{c.name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="text-center text-muted py-3">
                  No categories found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default Category;
