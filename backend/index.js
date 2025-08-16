// CRUD Operation
// Authentication
// Authorization{
//     Cookie
//     bcrypt
//     jwt
// }
// Role-based Access
// Protected Routes
// Data Association
// Multer


// all the imports
const express = require('express');
const connectDB = require('./config/db')
const userRoutes = require('./routes/userRoutes')
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Creating the server
const app= express();

// Calling the connectDB function
connectDB();

// Middlewares
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use("/api/user",userRoutes);


// // Create users in the array

// const users = [];

// app.post("/create",(req,res) => {
//     const user = req.body;
//     users.push(user);
//     res.send("User Created");
// })

// // Get all the elements in the array

// app.get('/create',(req,res) => {
//     res.json(users);
// })

// // Setting and Reading the cookie
// app.get('/',(req,res) => {
//     res.cookie("name","Aryan");
//     res.send("yes we did it");
// })

// app.get('/cookie',(req,res) => {
//     console.log(req.cookies);
//     res.send("Done");
// })

// // Bcrypt encryption and decryption
// // encryption
// app.get('/',(req,res) => {
//     bcrypt.genSalt(10, function(err, salt){
//         bcrypt.hash("password",salt,function(err, hash){
//             console.log(hash);
//             //decryption
//             bcrypt.compare("password",hash,function(err,result){
//             console.log(result);
//     })
//         });
//     });

    
//     res.send("Done baba Done");
// });


// // JWT
// app.get('/', (req, res)=>{
//     const token = jwt.sign({email:"aryan@gmail.com"},"pass");
//     res.cookie("token", token)
//     console.log(token)
//     res.send("done");
// })

// app.get('/read',(req,res) => {
//     const data = jwt.verify(req.cookies.token,"pass");
//     console.log(data);
//     res.send("mil gya cookies")

// })






app.listen(3000, () => {
    console.log("Server has started");
});