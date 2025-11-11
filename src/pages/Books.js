import React, { useState, useEffect } from "react";
import axios from "axios";

function Books() {
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    isbn: "",
    cat_id: "",
    aut_id: "",
    published_date: "",
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/books");
    setBooks(res.data);
  };

  const addBook = async () => {
    await axios.post("http://localhost:5000/books", newBook);
    setNewBook({ title: "", isbn: "", cat_id: "", aut_id: "", published_date: "" });
    fetchBooks();
  };

  const deleteBook = async (id) => {
    await axios.delete(`http://localhost:5000/books/${id}`);
    fetchBooks();
  };

  return (
    <div>
      <h2>📚 Books</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Title</th><th>ISBN</th><th>Category</th><th>Author</th><th>Published</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.BOOK_ID}>
              <td>{b.BOOK_ID}</td>
              <td>{b.TITLE}</td>
              <td>{b.ISBN}</td>
              <td>{b.CATEGORY}</td>
              <td>{b.AUTHOR}</td>
              <td>{b.PUBLISHED_DATE?.slice(0, 10)}</td>
              <td>
                <button className="button" onClick={() => deleteBook(b.BOOK_ID)}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Add Book</h3>
      <input placeholder="Title" value={newBook.title} onChange={(e) => setNewBook({...newBook, title: e.target.value})}/>
      <input placeholder="ISBN" value={newBook.isbn} onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}/>
      <input placeholder="Category ID" value={newBook.cat_id} onChange={(e) => setNewBook({...newBook, cat_id: e.target.value})}/>
      <input placeholder="Author ID" value={newBook.aut_id} onChange={(e) => setNewBook({...newBook, aut_id: e.target.value})}/>
      <input type="date" value={newBook.published_date} onChange={(e) => setNewBook({...newBook, published_date: e.target.value})}/>
      <button className="button" onClick={addBook}>➕ Add</button>
    </div>
  );
}

export default Books;
