import React, { useState, useEffect } from "react";
import axios from "axios";

function Authors() {
  const [authors, setAuthors] = useState([]);
  const [newAuthor, setNewAuthor] = useState({ f_name: "", l_name: "" });

  useEffect(() => {
    fetchAuthors();
  }, []);

  const fetchAuthors = async () => {
    const res = await axios.get("http://localhost:5000/authors");
    setAuthors(res.data);
  };

  const addAuthor = async () => {
    await axios.post("http://localhost:5000/authors", newAuthor);
    setNewAuthor({ f_name: "", l_name: "" });
    fetchAuthors();
  };

  const deleteAuthor = async (id) => {
    await axios.delete(`http://localhost:5000/authors/${id}`);
    fetchAuthors();
  };

  return (
    <div>
      <h2>✍️ Authors</h2>
      <table>
        <thead>
          <tr><th>ID</th><th>First Name</th><th>Last Name</th><th>Action</th></tr>
        </thead>
        <tbody>
          {authors.map((a) => (
            <tr key={a.AUTH_ID}>
              <td>{a.AUTH_ID}</td>
              <td>{a.F_NAME}</td>
              <td>{a.L_NAME}</td>
              <td>
                <button className="button" onClick={() => deleteAuthor(a.AUTH_ID)}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Add Author</h3>
      <input placeholder="First Name" value={newAuthor.f_name} onChange={(e) => setNewAuthor({...newAuthor, f_name: e.target.value})}/>
      <input placeholder="Last Name" value={newAuthor.l_name} onChange={(e) => setNewAuthor({...newAuthor, l_name: e.target.value})}/>
      <button className="button" onClick={addAuthor}>➕ Add</button>
    </div>
  );
}

export default Authors;
