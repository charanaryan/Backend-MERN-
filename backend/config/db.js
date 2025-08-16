const mongoose = require('mongoose');

// Establishing the database connection
const connectDB = async() => {

    // Writing the executables under the try block
    try{
        const connect = await mongoose.connect('mongodb://0.0.0.0/crud');
        console.log("MongoDB connected")
    }

    // Handling the errors via catch block
    catch(err){
        console.log(err.message);
    }
}

module.exports = connectDB;