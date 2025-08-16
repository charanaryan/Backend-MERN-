const express = require('express');
const userModel = require('../models/user');
const bcrypt = require('bcrypt');
const jwt =  require('jsonwebtoken');
const cookieParser = require('cookie-parser');

const app = express();
app.use(cookieParser());

const createUser = (req, res) => {
    try{
        const {name, email, password} = req.body;
        bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(password,salt, async(err, hash) => {
                const user = await userModel.create({
                    name,
                    email,
                    password : hash
                });
                res.send(user);
            });
        });
    }catch(err){
        res.status(500).json({
            success : false,
            message : err.message
        })
    }
}

const loginUser = async(req, res) => {
    try{
        const {email, password} = req.body;
        const user = await userModel.findOne({email});
        if(!user){
            return res.send("something went wrong")
        }
        bcrypt.compare(password,user.password,(err,result) => {
            if(!result){
                return res.send("something went wrong")
            }
            const token = jwt.sign({_id : user._id},process.env.JWT_SECRET);
            res.cookie("token", token)
            res.send("You logged In successfully")
        })
    }catch(err){
        res.status(500).json({
            success : false,
            message : err.message
        })
    }
}


module.exports = {createUser, loginUser};