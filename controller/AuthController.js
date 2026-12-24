const { UserModel } = require("../model/UserModel")
const jwt = require('jsonwebtoken');
const util = require("util")
const promisify = util.promisify
const promisifyJWTSign = promisify(jwt.sign)
const promisifyJWTVerify = promisify(jwt.verify)
const bcrypt = require('bcrypt');

const { OAuth2Client } = require("google-auth-library");
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const handleCreateUser = async (req, resp) => {
    try {
        const userObject = req.body

        const user = await UserModel.create(userObject)
        return resp.status(200).json({
            status: "sucess",
            message: "user create successfully",
            user: user
        })

    } catch (err) {
        return resp.status(400).json({
            status: "failure",
            message: "internal server error",
            err: err.message
        })

    }
}

const handleLogin = async (req, resp) => {
    try {
        const { email, password } = req.body
        const user = await UserModel.findOne({
            email: email
        })

        if (!user || !(await bcrypt.compare(password,user.password))) {
            return resp.status(400).json({
                message: "email or passowrd incorrect"
            });
        }

        const authToken = await promisifyJWTSign({ userId: user._id }, process.env.JWT_SECRET_KEY)
        resp.cookie("userInfo", authToken, {
            maxAge: 1000 * 60 * 60 * 24,
            httpOnly: true
        })

        return resp.status(200).json({
            status: "sucess",
            message: "user login successfully",
            user: user
        })

    } catch (err) {
        return resp.status(400).json({

            status: "failure",
            message: "internal server error",
            err: err.message
        })

    }
}

const handleGoogleLogin = async (req, res) => {
  try {
    const { credential } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const { name, email, sub, picture } = ticket.getPayload();

    let user = await UserModel.findOne({ email });

    if (!user) {
      user = await UserModel.create({
        name,
        email,
        googleId: sub,
        profileImage: picture,
      });
    }

    const authToken = await promisifyJWTSign(
      { userId: user._id },
      process.env.JWT_SECRET_KEY
    );

    res.cookie("userInfo", authToken, {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
    });

    return res.status(200).json({
      status: "success",
      message: "Google login successful",
      user,
    });
  } catch (err) {
    return res.status(401).json({
      status: "failure",
      message: "Google authentication failed",
    });
  }
};

const handleProfile = async (req, resp) => {
    try {
        const id = req.userId

        const user = await UserModel.findById(id)
        return resp.status(200).json({
            status: "sucess",
            user: user
        })

    } catch (err) {
        return resp.status(400).json({
            status: "failure",
            message: "internal server error",
            err: err.message
        })

    }
}

const handleGetAllUser = async (req, resp) => {
    try {

        const user = await UserModel.find()
        return resp.status(200).json({
            status: "sucess",
            user: user
        })

    } catch (err) {
        return resp.status(400).json({
            status: "failure",
            message: "internal server error",
            err: err.message
        })

    }
}


module.exports = {
    handleCreateUser,
    handleGetAllUser,
    handleLogin,
    handleProfile,
    handleGoogleLogin
}