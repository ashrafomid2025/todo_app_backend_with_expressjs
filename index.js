const express = require("express");
const mysql = require("mysql2/promise");
const app = express();
const pool =  mysql.createPool({
    database: "todo_with_node",
    user: "root",
    password: "",
    host: "127.0.0.1",
    waitForConnections: true,
    connectionLimit: 10
});
app.use(express.json())
app.get("/todo", async(req,res)=>{
  const [rows] =  await pool.query("SELECT * FROM todos");
  res.json(rows);
});
app.get("/todos/:id",async (req,res)=>{
    const id = req.params.id;
  const [rows] =   await pool.query("SELECT * FROM todos WHERE id = ?", [id]);
  res.json(rows);
});

app.listen(3000);