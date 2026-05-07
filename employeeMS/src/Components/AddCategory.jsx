import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';


const AddCategory = () => {
    const [category, setCategory] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!category.trim()) {
      alert("Category is required");
      return;
    }

        axios.post('http://localhost:3000/auth/add_category', {category})
        .then(result => {
            if(result.data.Status) {
                navigate("/dashboard/category")
            }else {
                alert(result.data.Error)
            }
        })
        .catch(error => console.log(error))
    }
  return (
     <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-12 col-md-6 col-lg-4">
          <div className="card shadow-lg border-0 p-4 rounded-4">

            <h3 className="text-center mb-4">Add Category</h3>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label htmlFor="category" className="form-label">
                  Category Name
                </label>

                <input
                  type="text"
                  id="category"
                  placeholder="Enter category"
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>

              <button className="btn btn-success w-100 py-2">
                Add Category
              </button>

            </form>

          </div>
        </div>

      </div>
    </div>
  )
}

export default AddCategory