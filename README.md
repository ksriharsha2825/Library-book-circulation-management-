# 📚 Library Management System

A full-stack **Library Management System** built with **React, Node.js, Express.js, and MySQL**. The application provides a web-based interface for managing books, authors, members, categories, checkouts, fines, renewals, overdue books, and member borrowing history.

## 🚀 Features

* 📚 **Book Management**

  * View books with ISBN, category, author, and publication date
  * Add new books
  * Delete books

* ✍️ **Author Management**

  * View authors
  * Add authors
  * Delete authors

* 📂 **Category Management**

  * View categories
  * Add categories
  * Delete categories

* 👤 **Member Management**

  * View library members
  * Add members
  * Delete members

* 📖 **Checkout Management**

  * View checkout records
  * Issue books to members
  * Automatically generate checkout and due dates
  * Delete checkout records

* 💰 **Fine Management**

  * View fines
  * Add fines
  * Update fine payment status
  * Delete fines

* 🔁 **Renewal Management**

  * View renewal records
  * Add renewal records

* ⏰ **Overdue Books**

  * Retrieve overdue-book information through the backend

* 📜 **Member History**

  * Search a member's borrowing history

* 🔗 **REST API**

  * React communicates with the Express backend using Axios
  * Express communicates with the MySQL database

---

## 🛠️ Tech Stack

### Frontend

* React 19
* React Router
* Axios
* HTML
* CSS
* Create React App

### Backend

* Node.js
* Express.js
* MySQL2
* CORS
* Body Parser

### Database

* MySQL 8
* Database: `lib_man`

---

## 🏗️ Project Architecture

```text
┌─────────────────────────────┐
│        React Frontend       │
│      localhost:3000         │
│                             │
│  Books | Authors | Members  │
│  Fines | Checkouts | etc.   │
└──────────────┬──────────────┘
               │
             Axios
               │
               ▼
┌─────────────────────────────┐
│      Node.js + Express      │
│      localhost:5000         │
│                             │
│       REST API Routes       │
└──────────────┬──────────────┘
               │
             MySQL
               │
               ▼
┌─────────────────────────────┐
│          MySQL              │
│         lib_man             │
└─────────────────────────────┘
```

---

## 📁 Project Structure

```text
mylib/
│
├── public/
│
├── src/
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Books.js
│   │   ├── Authors.js
│   │   ├── Categories.js
│   │   ├── Members.js
│   │   ├── Checkouts.js
│   │   ├── Fines.js
│   │   ├── Renewal.js
│   │   ├── OverdueBooks.js
│   │   └── MemberHistory.js
│   │
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── database/
│   └── lib_man.sql
│
├── .gitignore
├── package.json
└── README.md
```

---

## 🗄️ Database

The project uses a MySQL database named:

```text
lib_man
```

The database contains the following tables:

```text
author
book_author
books
categories
checkout
fines
members
ph_no
renewal
```

The supplied SQL dump contains the database schema and sample records for the library system.

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd mylib
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Set up MySQL

Open **MySQL Workbench** and create/select the database:

```sql
CREATE DATABASE IF NOT EXISTS lib_man;
USE lib_man;
```

Import the SQL file:

```text
database/lib_man.sql
```

After importing, verify the tables:

```sql
USE lib_man;
SHOW TABLES;
```

---

## 🔐 Database Configuration

The backend requires a MySQL connection with the following configuration:

```text
Host: localhost
User: root
Database: lib_man
```

**Do not commit your MySQL password to GitHub.**

Before pushing this project, move the database password from `server/server.js` into an environment variable such as:

```text
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=lib_man
```

and add `.env` to `.gitignore`.

---

## ▶️ Running the Application

### Start the backend

Open a terminal:

```bash
cd server
node server.js
```

The backend runs on:

```text
http://localhost:5000
```

You should see:

```text
🚀 Server running on port 5000
✅ Connected to MySQL database (lib_man)
```

### Start the frontend

Open another terminal in the project root:

```bash
npm start
```

The React application runs on:

```text
http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Endpoint              | Purpose                   |
| ------ | --------------------- | ------------------------- |
| GET    | `/books`              | Retrieve books            |
| POST   | `/books`              | Add a book                |
| DELETE | `/books/:id`          | Delete a book             |
| GET    | `/authors`            | Retrieve authors          |
| POST   | `/authors`            | Add an author             |
| DELETE | `/authors/:id`        | Delete an author          |
| GET    | `/categories`         | Retrieve categories       |
| POST   | `/categories`         | Add a category            |
| DELETE | `/categories/:id`     | Delete a category         |
| GET    | `/members`            | Retrieve members          |
| POST   | `/members`            | Add a member              |
| DELETE | `/members/:id`        | Delete a member           |
| GET    | `/checkouts`          | Retrieve checkout records |
| POST   | `/checkouts`          | Create a checkout         |
| DELETE | `/checkouts/:id`      | Delete a checkout         |
| GET    | `/renewal`            | Retrieve renewals         |
| POST   | `/renewal`            | Create a renewal          |
| GET    | `/fines`              | Retrieve fines            |
| POST   | `/fines`              | Add a fine                |
| PUT    | `/fines/:check_id`    | Update fine status        |
| DELETE | `/fines/:check_id`    | Delete a fine             |
| GET    | `/overdue`            | Retrieve overdue books    |
| GET    | `/member-history/:id` | Retrieve member history   |

---

## 📊 Database Relationships

The system uses relationships between books, authors, categories, members, and checkout records.

```text
Author
   │
   ├──────── Books
   │            │
   │            ├──── Categories
   │            │
   │            └──── Book Author
   │
Members
   │
   └──────── Checkout
                │
                ├──── Fines
                │
                └──── Renewal
```

---

## 🧪 Available React Scripts

From the project root:

### Start development server

```bash
npm start
```

### Run tests

```bash
npm test
```

### Create production build

```bash
npm run build
```

---

## 🔒 GitHub Security

The following files and directories should **not** be committed:

```text
node_modules/
.env
build/
coverage/
```

Never commit:

* MySQL passwords
* API keys
* private credentials
* personal user information

If the repository is public, make sure all sample member information in the SQL dump is dummy/test data.

---

## 🎯 Project Objective

The objective of this project is to provide a centralized web-based system for managing common library operations through a React frontend, a Node.js/Express REST API, and a MySQL relational database.

The application demonstrates:

* Relational database design
* SQL queries and relationships
* REST API development
* CRUD operations
* React component-based development
* Client-server communication
* Database integration

---

## 👨‍💻 Author

**Sriharsha**

Library Management System — Full Stack SQL Project
