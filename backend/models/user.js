const mongoose = require('mongoose');

// We are making the schema/blueprint of the users document
const userSchema = new mongoose.Schema({
    "name":{
        type:String,
        required : true
    },
    "email":{
        type:String,
        required : true,
    },
    "password":{
        type:String,
        required : true
    }
});

// Implementing the schema on the database
const userModel = mongoose.model('user', userSchema);

module.exports = userModel