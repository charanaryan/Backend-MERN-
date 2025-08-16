const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user');
const express = require('express');

const createUser = async(req,res) => {
    try{
        console.log(req.body);
        const {name, email, password, role} = req.body;
    
        bcrypt.genSalt(10,(err,salt) => {
            bcrypt.hash(password, salt, async(err, hash) => {
                await userModel.create({
                    name,
                    email,
                    password:hash,
                    role
                });
                res.send("user created")
            });
        });
    }catch(err){
        res.status(500).json({
            "success":false,
            "message":err.message
        })
    }
}

const loginUser = async(req,res) => {
    try{

        const {email, password} = req.body;
    
        const user = await userModel.findOne({email});
        if(!user) return res.status(401).json({ message: "Invalid credentials" });

        console.log(user);
    
        bcrypt.compare(password, user.password, (err, result) => {
            if(err){
                return res.status(500).json({ message: "Error validating password" });
            }
            if(!result){
                return res.status(401).json({ message: "Invalid credentials" });
            }
            const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.json({ success: true, token });
        })
    }catch(err){
        res.status(500).json({
            "success":false,
            "message":err.message
        })
    }

}

module.exports = {createUser, loginUser}