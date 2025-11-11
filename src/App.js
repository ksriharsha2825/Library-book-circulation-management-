import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import Members from "./pages/Members";
import Checkouts from "./pages/Checkouts";
import Fines from "./pages/Fines";
import Categories from "./pages/Categories";
import Renewal from "./pages/Renewal";
import OverdueBooks from "./pages/OverdueBooks";
import MemberHistory from "./pages/MemberHistory";

function App() {
  return (
    <Router>
      <header className="header">📚 Library Management System</header>

      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/authors">Authors</Link>
        <Link to="/members">Members</Link>
        <Link to="/checkouts">Checkouts</Link>
        <Link to="/fines">Fines</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/renewal">Renewal</Link>
        <Link to="/overdue">Overdue Books</Link>
        <Link to="/member-history">Member History</Link>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/authors" element={<Authors />} />
          <Route path="/members" element={<Members />} />
          <Route path="/checkouts" element={<Checkouts />} />
          <Route path="/fines" element={<Fines />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/renewal" element={<Renewal />} />
          <Route path="/overdue" element={<OverdueBooks />} />
          <Route path="/member-history" element={<MemberHistory />} />
        </Routes>
      </div>

      <footer className="footer">
        © 2025 Library Management System
      </footer>
    </Router>
  );
}

export default App;
