const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

require("dotenv").config();

// 🗃️ MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) console.error("❌ MySQL connection failed:", err);
  else console.log("✅ Connected to MySQL database (lib_man)");
});

// 🧩 Log all incoming requests
app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.url}`, req.body);
  next();
});

// ========================== AUTHORS ==========================
app.get("/authors", (req, res) => {
  db.query("SELECT * FROM author", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post("/authors", (req, res) => {
  const { f_name, l_name } = req.body;
  const sql = "INSERT INTO author (F_NAME, L_NAME) VALUES (?, ?)";
  db.query(sql, [f_name, l_name], (err) => {
    if (err) {
      console.error("❌ SQL Error:", err.sqlMessage);
      return res.status(400).json({ error: err.sqlMessage });
    }
    res.json({ message: "✅ Author added successfully" });
  });
});

app.delete("/authors/:id", (req, res) => {
  db.query("DELETE FROM author WHERE AUTH_ID = ?", [req.params.id], (err) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json({ message: "🗑️ Author deleted successfully" });
  });
});

// ========================== CATEGORIES ==========================
app.get("/categories", (req, res) => {
  db.query("SELECT * FROM categories", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post("/categories", (req, res) => {
  const { cat_name } = req.body;
  const sql = "INSERT INTO categories (CAT_NAME) VALUES (?)";
  db.query(sql, [cat_name], (err) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json({ message: "✅ Category added successfully" });
  });
});

app.delete("/categories/:id", (req, res) => {
  db.query("DELETE FROM categories WHERE CAT_ID = ?", [req.params.id], (err) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json({ message: "🗑️ Category deleted successfully" });
  });
});

// ========================== BOOKS ==========================
app.get("/books", (req, res) => {
  const sql = `
    SELECT 
      b.BOOK_ID, 
      b.TITLE, 
      b.ISBN, 
      c.CAT_NAME AS CATEGORY, 
      CONCAT(a.F_NAME, ' ', a.L_NAME) AS AUTHOR, 
      b.PUBLISHED_DATE 
    FROM books b
    LEFT JOIN author a ON b.AUT_ID = a.AUTH_ID
    LEFT JOIN categories c ON b.CAT_ID = c.CAT_ID
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});
app.post("/books", (req, res) => {
  const { title, isbn, cat_id, aut_id, published_date } = req.body;
  const sql =
    "INSERT INTO books (TITLE, ISBN, CAT_ID, AUT_ID, PUBLISHED_DATE) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [title, isbn, cat_id, aut_id, published_date], (err) => {
    if (err) {
      console.error("❌ SQL Error:", err.sqlMessage);
      return res.status(400).json({ error: err.sqlMessage });
    }
    res.json({ message: "✅ Book added successfully" });
  });
});

app.delete("/books/:id", (req, res) => {
  db.query("DELETE FROM books WHERE BOOK_ID = ?", [req.params.id], (err) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json({ message: "🗑️ Book deleted successfully" });
  });
});

// ========================== MEMBERS ==========================
app.get("/members", (req, res) => {
  db.query("SELECT * FROM members", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post("/members", (req, res) => {
  const { email, f_name, l_name, join_year } = req.body;
  const sql =
    "INSERT INTO members (EMAIL, F_NAME, L_NAME, JOIN_YEAR) VALUES (?, ?, ?, ?)";
  db.query(sql, [email, f_name, l_name, join_year], (err) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json({ message: "✅ Member added successfully" });
  });
});

app.delete("/members/:id", (req, res) => {
  db.query("DELETE FROM members WHERE MEM_ID = ?", [req.params.id], (err) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json({ message: "🗑️ Member deleted successfully" });
  });
});

// ========================== CHECKOUTS ==========================
app.get("/checkouts", (req, res) => {
  const sql = `
    SELECT 
      c.CHECK_ID,
      b.TITLE AS BOOK,
      CONCAT(m.F_NAME, ' ', m.L_NAME) AS MEMBER,
      c.CHECK_DATE,
      c.DUE_DATE
    FROM checkout c
    JOIN books b ON c.BOOK_ID = b.BOOK_ID
    JOIN members m ON c.MEM_ID = m.MEM_ID
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});


// ✅ Add new checkout (auto dates)
app.post("/checkouts", (req, res) => {
  const { book_id, mem_id } = req.body;

  const sql = `
    INSERT INTO checkout (BOOK_ID, MEM_ID, CHECK_DATE, DUE_DATE)
    VALUES (?, ?, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 7 DAY))
  `;
  db.query(sql, [book_id, mem_id], (err) => {
    if (err) {
      console.error("❌ SQL Error:", err.sqlMessage);
      return res.status(400).json({ error: err.sqlMessage });
    }
    res.json({ message: "✅ Checkout added successfully" });
  });
});

app.delete("/checkouts/:id", (req, res) => {
  db.query("DELETE FROM checkout WHERE CHECK_ID = ?", [req.params.id], (err) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json({ message: "🗑️ Checkout deleted successfully" });
  });
});

// ========================== RENEWAL ==========================
app.get("/renewal", (req, res) => {
  db.query("SELECT * FROM renewal", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post("/renewal", (req, res) => {
  const { check_id } = req.body;
  const sql = "INSERT INTO renewal (CHECK_ID) VALUES (?)";
  db.query(sql, [check_id], (err) => {
    if (err) {
      console.error("❌ SQL Error:", err.sqlMessage);
      return res.status(400).json({ error: err.sqlMessage });
    }
    res.json({ message: "✅ Renewal added successfully" });
  });
});

// ========================== FINES ==========================
app.get("/fines", (req, res) => {
  const sql = `
    SELECT 
      f.CHECK_ID,
      b.TITLE AS BOOK,
      CONCAT(m.F_NAME, ' ', m.L_NAME) AS MEMBER,
      f.FINE_AMT,
      f.DATE_ISSUE,
      f.PAID_STATUS
    FROM fines f
    JOIN checkout c ON f.CHECK_ID = c.CHECK_ID
    JOIN books b ON c.BOOK_ID = b.BOOK_ID
    JOIN members m ON c.MEM_ID = m.MEM_ID
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});



app.post("/fines", (req, res) => {
  const { check_id, fine_amt, date_issue, paid_status } = req.body;
  const sql =
    "INSERT INTO fines (CHECK_ID, FINE_AMT, DATE_ISSUE, PAID_STATUS) VALUES (?, ?, ?, ?)";
  db.query(sql, [check_id, fine_amt, date_issue, paid_status], (err) => {
    if (err) {
      console.error("❌ SQL Error:", err.sqlMessage);
      return res.status(400).json({ error: err.sqlMessage });
    }
    res.json({ message: "✅ Fine added successfully" });
  });
});

// ✅ Update fine payment status
app.put("/fines/:check_id", (req, res) => {
  const { paid_status } = req.body;
  const sql = "UPDATE fines SET PAID_STATUS = ? WHERE CHECK_ID = ?";
  db.query(sql, [paid_status, req.params.check_id], (err) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json({ message: `✅ Fine updated to '${paid_status}'` });
  });
});

app.delete("/fines/:check_id", (req, res) => {
  db.query("DELETE FROM fines WHERE CHECK_ID = ?", [req.params.check_id], (err) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json({ message: "🗑️ Fine deleted successfully" });
  });
});

// ========================== OVERDUE BOOKS ==========================
app.get("/overdue", (req, res) => {
  db.query("CALL GetOverdueBooks()", (err, results) => {
    if (err) {
      console.error("❌ SQL Error (Overdue):", err.sqlMessage);
      return res.status(500).json({ error: err.sqlMessage });
    }
    res.json(results[0]); // MySQL stored procedures return nested arrays
  });
});

// ========================== MEMBER HISTORY ==========================
app.get("/member-history/:id", (req, res) => {
  const memberId = req.params.id;
  db.query("CALL ListMemberHistory(?)", [memberId], (err, results) => {
    if (err) {
      console.error("❌ SQL Error (MemberHistory):", err.sqlMessage);
      return res.status(500).json({ error: err.sqlMessage });
    }
    res.json(results[0]);
  });
});



// ✅ SERVER START
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
