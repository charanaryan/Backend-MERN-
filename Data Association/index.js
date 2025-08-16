const express = require('express');
const mongoose = require('mongoose');
const userModel = require('./model/user');
const postModel = require('./model/product');


const app = express();

app.use(express.json());

mongoose.connect('mongodb://0.0.0.0/association').then(() => {
    console.log("MongoDB connected")
})



app.get('/user',async (req,res) => {
    const user = await userModel.create({
        "name":"Aryan",
        "age":23
    });
    res.send(user)
});

app.get('/post',async(req,res) => {
    const post = await postModel.create({
        "name":"AC",
        "user":"689b9ee403ce324c731d4d34"
    });

    const user = await userModel.findOne({_id:"689b9ee403ce324c731d4d34"});
    user.post.push(post._id);
    user.save();
    res.send({post, user})
});

app.listen(3000,() => {
    console.log("App Started")
})