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
 const {title} =  req.query;
 if(title){
   const [rows] =  await pool.query("SELECT * FROM todos WHERE content LIKE ?",[`%${title}%`])
    res.json(rows);
 }
  const [rows] =  await pool.query("SELECT * FROM todos");
  res.json(rows);
});
app.get("/todos/:id",async (req,res)=>{
    const id = req.params.id;
  const [rows] =   await pool.query("SELECT * FROM todos WHERE id = ?", [id]);
  res.json(rows);
});
app.delete("/todo/:todoId", async(req, res)=>{
  const id = req.params.todoId;
   try{
       const [result] = await pool.query("DELETE FROM todos WHERE id =?",[id])
       if(result.affectedRows >0){
         res.status(200).json({message: "One note deleted"})
       }
   }
   catch(err){
      res.status(500).json(err.message)
   }
})

// headers:{ accept:} body:

// post todo
app.post("/todo", async (req, res)=>{
  try{
    
  const {content, start_date} =  req.body;
  const [result] = await pool.query("INSERT INTO todos(content,start_date) VALUES(?,?)",[content,start_date]);
  if(result.affectedRows >0){
    res.status(200).json({message: "One note inserted"})
  }
  console.log(content, start_date)  
}
  catch(err){
    res.status(500).send(err.message);
  }
});

app.put("/todo/:todoId", async (req, res)=>{
   const id = req.params.todoId;
   const {content, completed} = req.body;
   const [result] =  await pool.query("UPDATE todos SET content =?, completed=? WHERE id =?", [content,completed,id])
   if(result.affectedRows>0){
      res.status(200).json({
        "message": "One note updated"
      })
   }
  })

app.listen(3030);