import express from "express";
import con from "../utils/db.js";
import jwt from "jsonwebtoken";
import bcrypt, { hash } from "bcrypt";
import multer from "multer";    // for image file
import path from "path";       //  for image file path

const router = express.Router();

router.post("/adminlogin", (req, res) => {
  // console.log(req.body);
  const sql = "SELECT * FROM admin WHERE email = ? and password = ?";

  con.query(sql, [req.body.email, req.body.password], (err, result) => {
    if (err) return res.json({ loginStatus: false, Error: "Query error" });
    if (result.length > 0) {
      const email = result[0].email;

      // create token
      const token = jwt.sign(
        { role: "admin", email: email , id: result[0].id},
        "jwt_secret_key",
        { expiresIn: "1d" },
      ); // 1d => 1 day

      // asign cookies
      res.cookie("token", token);
      return res.json({ loginStatus: true });
    } else {
      return res.json({ loginStatus: false, Error: "Wrong email or password" });
    }
  });
});

// API for Add Category
router.post("/add_category", (req, res) => {
  const sql = "INSERT INTO category (`name`) VALUES (?)";

  con.query(sql, [req.body.category], (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error" });
    return res.json({ Status: true });
  });
});

// Api to GET Category
router.get("/category", (req, res) => {
  const sql = "SELECT * FROM category";

  con.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error" });
    return res.json({ Status: true, Result: result });
  });
});

//iamge Upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // cd => stand for callback
    // null => here null stand for no error
    cb(null, 'Public/Images')
  },
  filename: (req, file, cb) => {
    cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname))
  }
})

const upload = multer({
  storage: storage
})

// Api for Add Employees
router.post("/add_employee", upload.single('image'), (req, res) => {
  const sql =
    `INSERT INTO employee (name, email,password,address,salary, category_id,image) VALUES (?)`;
    bcrypt.hash(req.body.password, 10, (err, hash) => {
      if(err) 
        return res.json({Status: false, Error: "Query Error"})
        const values = [
            req.body.name,
            req.body.email,
            hash,
            req.body.address,
            req.body.salary,
            req.body.category_id,
            req.file.filename        // image k lye file ka use krna hia
        ]

        con.query(sql, [values], (err, result)=> {
          if(err) return res.json({Status: false, Error: "Query Error"})
            return res.json({Status: true})
        })
    })
});

// Api to GET Employee
router.get("/employee", (req, res) => {
  const sql = "SELECT * FROM employee";

  con.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error" });
    return res.json({ Status: true, Result: result });
  });
});

// Api to Get employee id for Edit page
router.get("/employee/:id", (req,res)=> {
  const id = req.params.id;

   const sql = "SELECT * FROM employee WHERE id = ?";

  con.query(sql,[id], (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error" });
    return res.json({ Status: true, Result: result });
  });
  
})

// Api to update the Records
router.put("/edit_employee/:id", (req, res)=> {
  const id = req.params.id;

  const sql =`UPDATE employee 
  set name= ?, email= ?, salary= ?, address= ?, category_id= ? 
  WHERE id= ?`

   const values = [
            req.body.name,
            req.body.email,
            req.body.salary,
            req.body.address,
            req.body.category_id,
        ]
   con.query(sql,[...values, id], (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error" });
    return res.json({ Status: true, Result: result });
  });

})

// Api to delete employee
router.delete("/delete_employee/:id", (req, res)=> {
  const id = req.params.id;

  const sql = "DELETE FROM  employee WHERE id= ?"
   con.query(sql,[id], (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error"+err });
    return res.json({ Status: true, Result: result });
  });

})

//api to Get Total Admin
router.get("/admin_count", (req, res)=> {
  const sql= "SELECT COUNT(id) as admin FROM  admin"

  con.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error"+err });
    return res.json({ Status: true, Result: result });
  });
})

//api to Get Total Employee
router.get("/employee_count", (req, res)=> {
  const sql= "SELECT COUNT(id) as employee FROM  employee"

  con.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error"+err });
    return res.json({ Status: true, Result: result });
  });
})

//api to Get Total Salary
router.get("/salary_count", (req, res)=> {
  const sql= "SELECT SUM(salary) as salary FROM  employee"

  con.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error"+err });
    return res.json({ Status: true, Result: result });
  });
})

// api to Get admins records
router.get("/admin_records", (req,res)=> {
  const sql ="SELECT * FROM admin"

  con.query(sql, (err, result) => {
    if (err) return res.json({ Status: false, Error: "Query error"+err });
    return res.json({ Status: true, Result: result });
  });
})

//Api for Logout
router.get("/logout", (req,res)=> {
  res.clearCookie('token')
  return res.json({Status: true})
})

export { router as adminRouter };
