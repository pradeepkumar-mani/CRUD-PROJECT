const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "reactcrud",
});

db.connect((err) => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("DB Connected");
  }
});

// ===============================
// ✅ REGISTER
// ===============================
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const sql =
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

  db.query(sql, [name, email, password], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Registered Successfully",
    });
  });
});

// ===============================
// ✅ LOGIN
// ===============================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(401).json({
        message: "Invalid Login",
      });
    }

    res.json({
      message: "Login Success",
      user: result[0],
    });
  });
});

// ===============================
// ✅ GET USERS
// ===============================
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ===============================
// ✅ UPDATE USER
// ===============================
app.put("/users/:id", (req, res) => {
  const { name, email, password } = req.body;

  db.query(
    "UPDATE users SET name=?, email=?, password=? WHERE id=?",
    [name, email, password, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "User Updated",
      });
    }
  );
});

// ===============================
// ✅ DELETE USER
// ===============================
app.delete("/users/:id", (req, res) => {
  db.query(
    "DELETE FROM users WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "User Deleted",
      });
    }
  );
});

app.listen(port, () => {
  console.log(`🚀 Server running on ${port}`);
});