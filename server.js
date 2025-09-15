require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors")

const PORT = process.env.PORT || 3000;
const userRouter = require('./routes/userrouter');
const db = process.env.DATABASE_URI;


const app = express();
app.use(express.json());
app.use(cors())  //for frontend
app.use("/api/v1/", userRouter);

app.get('/', (req, res)=>{
    res.send("Welcome to my Semi Final Project");
});

app.use((err, req, res, next) => {
    if(err){
        return res.status(500).json({
            error: err.message
        })
    }
})
mongoose
    .connect(db)
    .then(()=>{
        console.log("Connected to the database successfully");

        app.listen(PORT, ()=>{
            console.log(`Server is running on port: ${PORT}`);
    });
})
    .catch((error)=>{
    console.log("Error connecting to the database", error.message);
});