const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    "name":String,
    "email":String,
    "password":String,
    "role":{
        type:String,
        enum:['admin','user']
    }
})

const userModel = mongoose.model('user',userSchema);

module.exports = userModel;