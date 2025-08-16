const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    "name":String,
    "age":Number,
    "post":[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'post'
    }]
})

const userModel = mongoose.model('user',userSchema);

module.exports = userModel