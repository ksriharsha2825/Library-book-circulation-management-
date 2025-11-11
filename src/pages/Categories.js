import React, { useState, useEffect } from "react";
import axios from "axios";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [newCat, setNewCat] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:5000/categories");
    setCategories(res.data);
  };

  const addCategory = async () => {
    await axios.post("http://localhost:5000/categories", { cat_name: newCat });
    setNewCat("");
    fetchCategories();
  };

  const deleteCategory = async (id) => {
    await axios.delete(`http://localhost:5000/categories/${id}`);
    fetchCategories();
  };

  return (
    <div>
      <h2>📂 Categories</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Category Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c.CAT_ID}>
              <td>{c.CAT_ID}</td>
              <td>{c.CAT_NAME}</td>
              <td>
                <button className="button" onClick={() => deleteCategory(c.CAT_ID)}>
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Add New Category</h3>
      <input
        placeholder="Category name"
        value={newCat}
        onChange={(e) => setNewCat(e.target.value)}
      />
      <button className="button" onClick={addCategory}>
        ➕ Add
      </button>
    </div>
  );
}

export default Categories;
