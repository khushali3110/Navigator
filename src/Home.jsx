import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaPencilAlt, FaTrash, FaEye, FaSortAlphaDown, FaSortAlphaUp } from "react-icons/fa";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [viewBook, setViewBook] = useState(null);

  // search / filter / sort states
  const [q, setQ] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [sortByNameAsc, setSortByNameAsc] = useState(true);

 

//discount
  function BookPrice({ price, discount }) {
  const finalPrice = price - (price * (discount || 0) / 100);


  return (
    <div>
      <p>Original Price: ₹{price}</p>
      <p>Discount: {discount}%</p>
      <p><strong>Final Price: ₹{finalPrice}</strong></p>
    </div>
  );
}



  // load from localStorage
  const loadData = () => {
    const data = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  // delete
  const trash = (id) => {
    if (confirm("Do you want to delete this item?")) {
      const newData = books.filter((b) => b.id !== id);
      localStorage.setItem("books", JSON.stringify(newData));
      setBooks(newData);
      alert("Deleted successfully");
    }
  };

  // get distinct subjects for filter dropdown
  const subjects = Array.from(new Set(books.map((b) => b.subject))).filter(Boolean);

  // filtered & searched list
  const filtered = books
    .filter((b) => {
      if (subjectFilter) return b.subject === subjectFilter;
      return true;
    })
    .filter((b) => {
      if (!q) return true;
      const s = q.toLowerCase();
      return (
        (b.name || "").toString().toLowerCase().includes(s) ||
        (b.subject || "").toString().toLowerCase().includes(s) ||
        (b.email || "").toString().toLowerCase().includes(s) ||
        (b.mobile || "").toString().toLowerCase().includes(s)
      );
    })
    .sort((a, b) => {
      const A = (a.name || "").toLowerCase();
      const B = (b.name || "").toLowerCase();
      if (A < B) return sortByNameAsc ? -1 : 1;
      if (A > B) return sortByNameAsc ? 1 : -1;
      return 0;
    });

  return (
    <>
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="text-center mb-3"> ✨ Book Collection 📚</h3>
          <NavLink to="/add-book" className="btn btn-success">
            Add Book
          </NavLink>
        </div>

        <div className="row g-2 mb-3">
          <div className="col-md-5">
            <input
              className="form-control"
              placeholder="Search by name, email, mobile, subject..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
            >
              <option value="">-- All Subjects --</option>
              {subjects.map((s, idx) => (
                <option key={idx} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2 d-flex">
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => setSortByNameAsc((p) => !p)}
              title={sortByNameAsc ? "Sort A → Z" : "Sort Z → A"}
            >
              {sortByNameAsc ? <FaSortAlphaDown /> : <FaSortAlphaUp />} Sort
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={() => {
                // reset filters
                setQ("");
                setSubjectFilter("");
                setSortByNameAsc(true);
              }}
              title="Reset filters"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Preview</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Subject</th>
                <th>Discount</th>
                <th>Price</th>
                <th style={{ minWidth: 140 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-4">
                    No records found.
                  </td>
                </tr>
              ) : (
                filtered.map((b, i) => (
                  <tr key={b.id}>
                    <td>{i + 1}</td>
                    <td style={{ width: 80 }}>
                      <img
                        src={b.img || "https://via.placeholder.com/60x60?text=No+Img"}
                        alt="preview"
                        width="60"
                        height="60"
                        style={{ objectFit: "cover", borderRadius: 6 }}
                      />
                    </td>
                    <td>{b.name}</td>
                    <td>{b.email}</td>
                    <td>{b.mobile}</td>
                    <td>{b.subject}</td>
                    <td>{b.discount ? `${b.discount}%` : "-"}</td>
                    <td>{b.price ? `₹${b.price}` : "-"}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger me-1"
                        onClick={() => trash(b.id)}
                      >
                        <FaTrash />
                      </button>

                      <NavLink
                        to={`/update-book/${b.id}`}
                        className="btn btn-sm btn-outline-warning me-1"
                      >
                        <FaPencilAlt />
                      </NavLink>

                      <button
                        className="btn btn-sm btn-outline-info"
                        data-bs-toggle="modal"
                        data-bs-target="#viewModal"
                        onClick={() => setViewBook(b)}
                      >
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>




     
     {/* View Modal */}
<div className="modal fade" id="viewModal" tabIndex="-1" aria-hidden="true">
  <div className="modal-dialog modal-dialog-centered modal-lg">
    <div className="modal-content">
      <div className="modal-header bg-info text-white">
        <h5 className="modal-title">Book Details</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div className="modal-body">
        {viewBook ? (
          <table className="table table-bordered">
            <tbody>
             
              <tr>
                <th scope="row">Name</th>
                <td>{viewBook.name}</td>
              </tr>
              <tr>
                <th scope="row">Email</th>
                <td>{viewBook.email}</td>
              </tr>
              <tr>
                <th scope="row">Mobile</th>
                <td>{viewBook.mobile}</td>
              </tr>
              <tr>
                <th scope="row">Subject</th>
                <td>{viewBook.subject}</td>
              </tr>
             
              <tr>
                <th scope="row">Price</th>
                <td>₹{viewBook.price}</td>
              </tr>
              <tr>
                <th scope="row">Discount</th>
                <td>{viewBook.discount ? `${viewBook.discount}%` : "No Discount"}</td>
              </tr>
              <tr>
                <th scope="row">Final Price</th>
                <td>
                  {viewBook.discount && Number(viewBook.discount) > 0
                    ? `₹${(
                        viewBook.price -
                        (viewBook.price * viewBook.discount) / 100
                      ).toFixed(2)}`
                    : `₹${viewBook.price}`}
                </td>
              </tr>
               <tr>
                <th scope="row">Image</th>
                <td>
                  <img
                    src={viewBook.img || "https://via.placeholder.com/150x150?text=No+Image"}
                    alt="Book"
                    width="230"
                    height="230"
                    style={{ objectFit: "cover", borderRadius: 2 }}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        ) : (
          <p>No data available</p>
        )}
      </div>
    </div>
  </div>
</div>

    </>
  );
};

export default Home;
