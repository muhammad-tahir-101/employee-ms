import express from "express";
import cors from "cors";
import { adminRouter } from "./Router/adminRoute.js";
import { EmployeeRouter } from "./Router/EmployeeRoute.js";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken"

const app = express();
app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
); // to connect backend with frontend

app.use(express.json()); // to covert frontend data json formet
app.use("/auth", adminRouter);
app.use("/employee", EmployeeRouter)
app.use(cookieParser());
app.use(express.static('Public'))

const verifyUser = (req, res, next) => {
 const token = req.cookies.token;
 if(token){
    jwt.verify(token, "jwt_secret_key", (err, decoded)=> {
      if(err) res.json({Status:false, Error: "Wrong token"})
        req.id = decoded.id;
      req.role = decoded.role;
      next();
    })
 } else {
  return res.json({Status: false , Error: "Not Authenticated"})
 }
}

app.use("/verify", verifyUser, (req,res)=>{
  return res.json({Status: true, role: req.role, id: req.id})
})

app.listen(3000, () => {
  console.log("server is running");
});
