const mongoose = require('mongoose');
const express = require("express");
const dotenv = require("dotenv");
const cookie = require('cookie-parser')
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie");
const cors = require('cors');
const { AuthRouter } = require('./router/AuthRouter');

const http = require("http");
const { Server } = require("socket.io");


dotenv.config();

const app = express()
const server = http.createServer(app);
const corsConfig = {
    origin: true,
    credentials: true,
}

const io = new Server(server, {
    cors: {
        origin: true,
        credentials: true,
    },
});

io.use((socket, next) => {
    try {
        const cookies = cookieParser.parse(
            socket.handshake.headers.cookie || ""
        );

        const token = cookies.userInfo;

        if (!token) {
            return next(new Error("Authentication required"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        socket.userId = decoded.userId;

        next();
    } catch (err) {
        next(new Error("Invalid token"));
    }
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.userId);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.userId);
    });
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookie());
app.use(cors(corsConfig));

const url = `mongodb+srv://${process.env.DB_NAME}:${process.env.DB_PASSWORD}@cluster0.woyjlpa.mongodb.net/`
mongoose.connect(url)
    .then(() => console.log('------Connected!------'));


app.use("/api/auth",AuthRouter)

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`localhost: ${PORT}`)
})