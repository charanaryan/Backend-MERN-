const express = require('express');
const mongoose = require('mongoose');


const app = express();

app.use(express.json());

mongoose.connect('mongodb://0.0.0.0/crud').then(() => {
    console.log("MongoDB connected")
})

const userSchema = new mongoose.Schema({
    "name":String
})

const userModel = mongoose.model('user',userSchema);

// Performing CRUD operation through array
// const users = [];
// CREATE
app.post('/',async(req,res) => {
    const {name} = req.body;
    const user = await userModel.create({name})
    res.send(user);
})
// READ
app.get('/',async(req,res) => {
    const result = await userModel.find();
    res.send(result);
})
// READ BY ID
app.get('/:id',async(req,res) => {
    const {id} = req.params;
    const user = await userModel.findById(id);
    res.send(user);
})
//UPDATE
app.put('/:id',async(req,res) => {
    const {id} = req.params;
    const user = await userModel.findByIdAndUpdate(id,req.body,{new:true});
    res.send(user);
})
//DELETE
app.delete('/:id',async(req,res) => {
    const {id} = req.params;
    const user = await userModel.findByIdAndDelete(id);
    res.send(user);
})


app.listen(3000,() => {
    console.log("App has started")
})

















// // Performing CRUD operation through array
// const users = [];
// // CREATE
// app.post('/',(req,res) => {
//     const user = req.body;
//     users.push(req.body);
//     res.send(users);
// })
// // READ
// app.get('/',(req,res) => {
//     res.send(users);
// })
// // READ BY ID
// app.get('/:id',(req,res) => {
//     const user = users.find(u => u.id == req.params.id);
//     res.send(user);
// })
// //UPDATE
// app.put('/:id',(req,res) => {
//     const index = users.findIndex(u => u.id == req.params.id);
//     users[index] = {...index,...req.body};
//     res.send(users);
// })
// //DELETE
// app.delete('/:id',(req,res) => {
//     const index = users.findIndex(u => u.id == req.params.id);
//     const deleted = users.splice(index,1);
//     res.send(users);
// })