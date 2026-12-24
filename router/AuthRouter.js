const express = require("express")
const {
    handleCreateUser, 
    handleGetAllUser,   
     handleLogin,
    handleProfile,
handleGoogleLogin } = require("../controller/AuthController")
const { handleAuthMiddleware } = require("../middleware/AuthMiddleware")


const AuthRouter = express.Router()

AuthRouter
    .post("/signup", handleCreateUser)
    .get("/getAllUser", handleGetAllUser)
    .post("/login", handleLogin)
    .get("/profile", handleAuthMiddleware, handleProfile)
    AuthRouter.post("/google-login", handleGoogleLogin);
module.exports = {
    AuthRouter
}