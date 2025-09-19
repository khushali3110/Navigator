import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    const allBooks = JSON.parse(localStorage.getItem("books")) || [];
    const book = allBooks.find((b) => b.id === Number(id));
    if (book) {
      setFormData(book);
    } else {
      alert("Book not found");
      navigate("/");
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allBooks = JSON.parse(localStorage.getItem("books")) || [];
    const updated = allBooks.map((b) =>
      b.id === Number(id) ? { ...formData } : b
    );

    localStorage.setItem("books", JSON.stringify(updated));
    alert("Book updated successfully!");
    navigate("/");
  };

  if (!formData) return <p className="text-center mt-4">Loading...</p>;

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="card-title mb-3">Update Book</h4>
          <form onSubmit={handleSubmit}>
            <div className="row g-2">
              <div className="col-md-6">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Name"
                  className="form-control"
                />
              </div>
              <div className="col-md-6">
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="form-control"
                  type="email"
                />
              </div>

              <div className="col-md-4">
                <input
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Mobile"
                  className="form-control"
                />
              </div>

              <div className="col-md-4">
                <input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="form-control"
                  required
                />
              </div>

              <div className="col-md-2">
                <input
                  name="discount"
                  value={formData.discount}
                  onChange={handleChange}
                  placeholder="Discount (%)"
                  className="form-control"
                  type="number"
                />
              </div>

              <div className="col-md-2">
                <input
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Price"
                  className="form-control"
                  type="number"
                />
              </div>

              <div className="col-12">
                <input
                  name="img"
                  value={formData.img}
                  onChange={handleChange}
                  placeholder="Image URL"
                  className="form-control"
                />
              </div>

              <div className="col-12 d-flex gap-2">
                <button className="btn btn-primary">Update</button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateBook;
