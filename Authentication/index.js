const express = require('express');
const dotenv= require('dotenv');
const connectDB = require('./config/db')
const userRoutes = require('./routes/userRoutes')

dotenv.config();
connectDB();

const app = express();
app.use(express.json())
app.use('/api',userRoutes);
const port = process.env.PORT||400
app.listen(port, () => {
    console.log(`Server started at port ${port}`);
})