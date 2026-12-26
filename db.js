const mysql = require("mysql2/promise");

export const pool =  mysql.createPool({
    database: "todo_with_node",
    user: "root",
    password: "",
    host: "127.0.0.1",
    waitForConnections: true,
    connectionLimit: 10
});



