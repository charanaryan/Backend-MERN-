const express = require('express');
const path = require('path')
const multer = require('multer');

const app = express();

app.set("view engine","ejs")
app.set("views",path.resolve('./views'))

const storage = multer.diskStorage({
    destination : function(req,file,cb){
        return cb(null,'./uploads')
    },
    filename : function(req,file,cb){
        return cb(null,`${Date.now}-${file.originalname}`)
    }
})

const upload = multer({storage})
app.get('/',(req,res) => {
    res.render('register')
})

app.post('/upload', upload.single('file'),(req,res) => {
    console.log(req.file)
    res.send("Done")

})

app.listen(3000,() => {
    console.log("Started")
})