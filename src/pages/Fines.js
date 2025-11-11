import React, { useState, useEffect } from "react";
import axios from "axios";

function Fines() {
  const [fines, setFines] = useState([]);
  const [checkId, setCheckId] = useState("");
  const [fineAmt, setFineAmt] = useState("");
  const [paidStatus, setPaidStatus] = useState("Unpaid");

  useEffect(() => {
    fetchFines();
  }, []);

  const fetchFines = async () => {
    const res = await axios.get("http://localhost:5000/fines");
    setFines(res.data);
  };

  const addFine = async () => {
    if (!checkId || !fineAmt) return alert("Enter check ID and fine amount");
    const date_issue = new Date().toISOString().split("T")[0];
    await axios.post("http://localhost:5000/fines", {
      check_id: checkId,
      fine_amt: fineAmt,
      date_issue,
      paid_status: paidStatus,
    });
    alert("✅ Fine added");
    setCheckId("");
    setFineAmt("");
    setPaidStatus("Unpaid");
    fetchFines();
  };

  const markAsPaid = async (checkId) => {
    await axios.put(`http://localhost:5000/fines/${checkId}`, { paid_status: "Paid" });
    alert("✅ Marked as Paid");
    fetchFines();
  };

  const deleteFine = async (checkId) => {
    if (!window.confirm("Delete this fine?")) return;
    await axios.delete(`http://localhost:5000/fines/${checkId}`);
    fetchFines();
  };

  return (
    <div className="page-container">
      <h2 className="page-title">💰 Fine Management</h2>

      <div className="form-section">
        <input
          type="number"
          placeholder="Checkout ID"
          value={checkId}
          onChange={(e) => setCheckId(e.target.value)}
          className="input"
        />
        <input
          type="number"
          placeholder="Fine Amount"
          value={fineAmt}
          onChange={(e) => setFineAmt(e.target.value)}
          className="input"
        />
        <select value={paidStatus} onChange={(e) => setPaidStatus(e.target.value)} className="input">
          <option value="Unpaid">Unpaid</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>
        <button onClick={addFine} className="button">➕ Add Fine</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Check ID</th>
            <th>Book</th>
            <th>Member</th>
            <th>Fine Amount</th>
            <th>Date Issued</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {fines.map((f) => (
            <tr key={f.CHECK_ID}>
              <td>{f.CHECK_ID}</td>
              <td>{f.BOOK}</td>
              <td>{f.MEMBER}</td>
              <td>{f.FINE_AMT}</td>
              <td>{new Date(f.DATE_ISSUE).toLocaleDateString()}</td>
              <td>{f.PAID_STATUS}</td>
              <td>
                {f.PAID_STATUS !== "Paid" && (
                  <button className="button" onClick={() => markAsPaid(f.CHECK_ID)}>
                    ✅ Mark Paid
                  </button>
                )}
                <button className="button" onClick={() => deleteFine(f.CHECK_ID)}>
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

export default Fines;
