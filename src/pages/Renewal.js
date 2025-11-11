// src/pages/Renewal.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function Renewal() {
  const [renewals, setRenewals] = useState([]);
  const [checkId, setCheckId] = useState("");

  // Fetch all renewals
  const fetchRenewals = async () => {
    try {
      const res = await axios.get("http://localhost:5000/renewal");
      setRenewals(res.data);
    } catch (err) {
      console.error("Error fetching renewals:", err);
      alert("Failed to fetch renewal data");
    }
  };

  // Add a new renewal
  const addRenewal = async () => {
    if (!checkId) return alert("Please enter a valid Checkout ID");

    try {
      await axios.post("http://localhost:5000/renewal", { check_id: checkId });
      alert("✅ Renewal added successfully!");
      setCheckId("");
      fetchRenewals();
    } catch (err) {
      console.error("Renewal Error:", err);
      if (err.response?.data?.error?.includes("Renewal limit"))
        alert("❌ Renewal limit exceeded! You can renew only 3 times.");
      else alert("Error adding renewal: " + (err.response?.data?.error || "Unknown"));
    }
  };

  useEffect(() => {
    fetchRenewals();
  }, []);

  return (
    <div className="page-container">
      <h2 className="page-title">🔁 Renewal Management</h2>

      <div className="form-section">
        <input
          type="number"
          placeholder="Enter Checkout ID"
          value={checkId}
          onChange={(e) => setCheckId(e.target.value)}
          className="input"
        />
        <button onClick={addRenewal} className="button">
          ➕ Add Renewal
        </button>
      </div>

      <h3>📜 Renewal Records</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Renewal ID</th>
            <th>Checkout ID</th>
            <th>Renew Date</th>
            <th>New Due Date</th>
          </tr>
        </thead>
        <tbody>
          {renewals.map((r) => (
            <tr key={r.RENEW_ID}>
              <td>{r.RENEW_ID}</td>
              <td>{r.CHECK_ID}</td>
              <td>{r.RENEW_DATE ? new Date(r.RENEW_DATE).toLocaleDateString() : "—"}</td>
              <td>{r.NEW_DUE_DATE ? new Date(r.NEW_DUE_DATE).toLocaleDateString() : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Renewal;
