const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db')
const userRoutes = require('./routes/userRoutes')
const { verifyToken, checkRoles } = require('./middlewares/authMiddleware')

const app = express();
dotenv.config();
connectDB();

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(express.static('public'))
app.use('/api',userRoutes);

app.get('/admin',verifyToken, checkRoles(['admin']), (req,res) => {
    res.send("Welcome to Admin routes")
})

app.listen(3000, () => {
    console.log("App has started")
})