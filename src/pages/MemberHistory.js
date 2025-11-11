import React, { useState } from "react";
import axios from "axios";

export default function MemberHistory() {
  const [memberId, setMemberId] = useState("");
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    if (!memberId) return;
    try {
      const res = await axios.get(`http://localhost:5000/member-history/${memberId}`);
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-white text-purple-900 rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center text-purple-700">
        👤 Member Borrow History
      </h2>
      <div className="flex gap-2 mb-4 justify-center">
        <input
          type="number"
          placeholder="Enter Member ID"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          className="border border-purple-400 rounded p-2"
        />
        <button
          onClick={fetchHistory}
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Fetch History
        </button>
      </div>

      <table className="w-full border border-purple-300 text-center">
        <thead className="bg-purple-100">
          <tr>
            <th>Book Title</th>
            <th>Checkout Date</th>
            <th>Due Date</th>
            <th>Renew Date</th>
            <th>Fine</th>
            <th>Paid Status</th>
          </tr>
        </thead>
        <tbody>
          {history.map((h, i) => (
            <tr key={i} className="border-t">
              <td>{h.BookTitle}</td>
              <td>{h.CHECK_DATE?.slice(0, 10)}</td>
              <td>{h.DUE_DATE?.slice(0, 10)}</td>
              <td>{h.RENEW_DATE?.slice(0, 10) || "-"}</td>
              <td>{h.FINE_AMT || 0}</td>
              <td>{h.PAID_STATUS || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
