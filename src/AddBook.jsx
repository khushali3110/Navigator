import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    id: Date.now(),
    name: "",
    email: "",
    mobile: "",
    subject: "",
      discount: "No Discount",
    price: "",
    img: ""
  });




  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = (e) => {
  e.preventDefault();
  if (!formData.name || !formData.subject) {
    alert("Please enter name and subject");
    return;
  }

  const bookData = {
    ...formData,
    discount: formData.discount || "No Discount"
  };

  const old = JSON.parse(localStorage.getItem("books")) || [];
  old.push(bookData);
  localStorage.setItem("books", JSON.stringify(old));
  alert("Book added");
  navigate("/");
};

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="card-title mb-3">Add Book</h4>
          <form onSubmit={handleSubmit}>
            <div className="row g-2">
              <div className="col-md-6">
                <input name="name" value={formData.name} onChange={handleChange} required placeholder="Name" className="form-control" />
              </div>
              <div className="col-md-6">
                <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="form-control" type="email" />
              </div>

              <div className="col-md-4">
                <input name="mobile" value={formData.mobile} onChange={handleChange} placeholder="Mobile" className="form-control" />
              </div>

              <div className="col-md-4">
                <input name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" className="form-control" required />
              </div>

              <div className="col-md-2">
                <input name="discount" value={formData.discount} onChange={handleChange} placeholder="Discount (%)" className="form-control" type="number" />
              </div>

              <div className="col-md-2">
                <input name="price" value={formData.price} onChange={handleChange} placeholder="Price" className="form-control" type="number" />
              </div>

              <div className="col-12">
                <input name="img" value={formData.img} onChange={handleChange} placeholder="Image URL" className="form-control" />
              </div>

              <div className="col-12 d-flex gap-2">
                <button className="btn btn-success">Save</button>
                <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBook;
