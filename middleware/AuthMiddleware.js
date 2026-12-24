
const jwt = require('jsonwebtoken');
const util = require("util")
const promisify = util.promisify
const promisifyJWTSign = promisify(jwt.sign)
const promisifyJWTVerify = promisify(jwt.verify)

const handleAuthMiddleware = async (req, resp, next) => {
    try {

        if (!req.cookies || !req.cookies.userInfo) {

            return resp.status(400).json({
                message: "please login",
            })
        }

        const authToken = await req.cookies.userInfo

        const unLockToken = await promisifyJWTVerify(authToken, process.env.JWT_SECRET_KEY)

        req.userId = unLockToken.userId
        next()

    } catch (err) {
        return resp.status(400).json({
            status: "failure",
            message: "internal server error",
            err: err.message
        })
    }
}


module.exports = {
    handleAuthMiddleware
}