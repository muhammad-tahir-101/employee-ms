import mysql from 'mysql2';

const con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "tahir@321",
  database: "employeems",
});

con.connect(function (err) {
  if (err) {
    console.log("Database connection error:", err);
  } else {
    console.log("connected to db");
  }
});

export default con;
