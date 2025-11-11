import React, { useState, useEffect } from "react";
import axios from "axios";

function Checkouts() {
  const [checkouts, setCheckouts] = useState([]);
  const [bookId, setBookId] = useState("");
  const [memId, setMemId] = useState("");

  useEffect(() => {
    fetchCheckouts();
  }, []);

  const fetchCheckouts = async () => {
    const res = await axios.get("http://localhost:5000/checkouts");
    setCheckouts(res.data);
  };

  const addCheckout = async () => {
    if (!bookId || !memId) return alert("Please enter Book ID and Member ID");
    try {
      await axios.post("http://localhost:5000/checkouts", { book_id: bookId, mem_id: memId });
      alert("✅ Checkout created successfully");
      setBookId("");
      setMemId("");
      fetchCheckouts();
    } catch (err) {
      console.error(err);
      alert("❌ Error: " + (err.response?.data?.error || err.message));
    }
  };

  const deleteCheckout = async (id) => {
    if (!window.confirm("Delete this checkout?")) return;
    await axios.delete(`http://localhost:5000/checkouts/${id}`);
    fetchCheckouts();
  };

  return (
    <div className="page-container">
      <h2 className="page-title">📚 Checkouts</h2>

      <div className="form-section">
        <input
          placeholder="Book ID"
          type="number"
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          className="input"
        />
        <input
          placeholder="Member ID"
          type="number"
          value={memId}
          onChange={(e) => setMemId(e.target.value)}
          className="input"
        />
        <button onClick={addCheckout} className="button">➕ Checkout</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Book</th>
            <th>Member</th>
            <th>Checkout Date</th>
            <th>Due Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {checkouts.map((c) => (
            <tr key={c.CHECK_ID}>
              <td>{c.CHECK_ID}</td>
              <td>{c.BOOK}</td>
              <td>{c.MEMBER}</td>
              <td>{new Date(c.CHECK_DATE).toLocaleDateString()}</td>
              <td>{new Date(c.DUE_DATE).toLocaleDateString()}</td>
              <td>
                <button className="button" onClick={() => deleteCheckout(c.CHECK_ID)}>
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Checkouts;
