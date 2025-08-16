const express = require('express')
const userModel = require('../models/user');
const bcrypt = require('bcrypt'); 
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');

const app = express();


app.use(cookieParser());

const createUser = (req, res) => {
    try{
        const {name, email, password} = req.body;

        // Early return
        if(!name || !email ||!password) return res.send("All fields are mandatory");

        const hashed = bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(password, salt, async(err, hash) => {
                const create = await userModel.create({
                    name,
                    email,
                    password : hash
                });
                
                // creating thr token
                const token = jwt.sign({email : userModel.email}, "secret")
                console.log(token)
                res.cookie("token", token)
                res.send(create);
            });
        });
    

    }
    catch(err){
        console.log(err.message)
    }
}

const loginUser = (req, res) => {
    const {name, email, password} = req.body;
    const user = userModel.findOne({email});
    if(!user) return res.send("Something went wrong");

    bcrypt.compare(password, user.password, (err, result) => {
        console.log(result);
        if(!result){
            const token = jwt.sign({email : user.email}, "secret")
            res.cookie("token", token)
            return res.send("Something went wrong");

        } 
        else return res.send("You logged In")
    });

}

const logoutUser = (req, res) => {
    res.cookie("token", "");
    res.redirect('/login');
}

// Routes for registering a user
// const createUser = (req, res) => {
//     try{
//         const {name, email, password} = req.body;

//         // Early return
//         if(!name || !email ||!password) return res.send("All fields are mandatory");

//         bcrypt.genSalt(10, (err, salt) => {
//             bcrypt.hash(password, salt, async(err, hash) => {
//                 const create = await userModel.create({
//                     name,
//                     email,
//                     password : hash
//                 });
        
                
//                 res.send(create);
//             });
//         });
    

//     }
//     catch(err){
//         console.log(err.message)
//     }
// }

const readUser = async(req, res) => {
    try{
        const find = await userModel.find();
        console.log(find);
        res.send(find);
    }
    catch(err){
        console.log(err.message);
    }
}

const updateUser = async(req, res) => {
    try{
        const {id} = req.params;
        const{name, email, password} = req.body;
        const update = await userModel.findByIdAndUpdate(id,{name,email,password},{new : true});
        res.send(update);
        console.log(update);

    }
    catch(err){
        console.log(err.message);
    }
}

const deleteUser = async(req, res) => {
    try{
        const {id} = req.params;
        const deleted = userModel.findByIdAndDelete(id);
        res.send("The user is deleted");
        console.log("The user is deleted");

    }
    catch(err){
        console.log(err.message);
    }
}

module.exports = {createUser,  readUser, updateUser, deleteUser, loginUser, logoutUser};