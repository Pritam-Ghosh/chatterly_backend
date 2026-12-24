const mongoose = require('mongoose');
const express = require("express");
const dotenv = require("dotenv");
const cookie = require('cookie-parser')
const cors = require('cors');
const { AuthRouter } = require('./router/AuthRouter');
dotenv.config();

const app = express()

const corsConfig = {
    origin: true,
    credentials: true,
}



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookie());
app.use(cors(corsConfig));

const url = `mongodb+srv://${process.env.DB_NAME}:${process.env.DB_PASSWORD}@cluster0.woyjlpa.mongodb.net/`
mongoose.connect(url)
    .then(() => console.log('------Connected!------'));


app.use("/api/auth",AuthRouter)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`localhost: ${PORT}`)
})