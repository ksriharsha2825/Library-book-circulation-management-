import React, { useEffect, useState } from "react";
import axios from "axios";

export default function OverdueBooks() {
  const [overdue, setOverdue] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/overdue")
      .then((res) => setOverdue(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6 bg-white text-purple-900 rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center text-purple-700">
        📕 Overdue Books
      </h2>
      <table className="w-full border border-purple-300 text-center">
        <thead className="bg-purple-100">
          <tr>
            <th>Member ID</th>
            <th>Member</th>
            <th>Book Title</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {overdue.map((o, i) => (
            <tr key={i} className="border-t">
              <td>{o.MEM_ID}</td>
              <td>{o.Member}</td>
              <td>{o.Book}</td>
              <td>{o.DUE_DATE?.slice(0, 10)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
