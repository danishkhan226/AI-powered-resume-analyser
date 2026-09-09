const userModel = require("../models/user")
const blacklistModel = require("../models/blacklist")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const cookieOptions = {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production"
}

async function registerUser(req,res) {
    try {
        const {username,email,password} = req.body

        if(!username || !email || !password) {
            return res.status(400).json({
                message : "All fields are required"
            })
        }

        const isUserExist = await userModel.findOne({
            $or : [
                {username},
                {email}
            ]
        })

        if(isUserExist) {
            return res.status(400).json({
                message : "User already exists"
            })
        }

        const hash = await bcrypt.hash(password,10);

        const user = await userModel.create({
            username,
            email,
            password : hash
        })

        const token = jwt.sign({id : user._id , username : user.username, time: new Date()},process.env.JWT_SECRET,{
            expiresIn : "1d",
            jwtid: require("crypto").randomUUID()
        })

        res.cookie("token", token, cookieOptions);

        return res.status(201).json({
            message : "User registered successfully",
            user : {
                id : user._id,
                username : user.username,
                email : user.email
            }
        })
    } catch (error) {
        console.error("registerUser error:", error);
        return res.status(500).json({
            message: error.message || "Internal server error during registration"
        });
    }
}

async function loginUser(req,res) {
    try {
        const {identifier,password} = req.body

        if (!identifier || !password) {
            return res.status(400).json({
                message: "Identifier and password are required"
            });
        }

        const user = await userModel.findOne({
            $or : [
                {username : identifier},
                {email : identifier}
            ]
        })

        if(!user) {
            return res.status(409).json({
                message : "User not Found"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if(!isPasswordValid) {
            return res.status(409).json({
                message : "Invalid credentials"
            })
        }

        const token = jwt.sign({id : user._id , username : user.username, time: new Date()},process.env.JWT_SECRET,{
            expiresIn : "1d",
            jwtid: require("crypto").randomUUID()
        })

        res.cookie("token", token, cookieOptions);

        return res.status(200).json({
            message : "User logged in successfully",
            user : {
                id : user._id,
                username : user.username,
                email : user.email
            }
        })
    } catch (error) {
        console.error("loginUser error:", error);
        return res.status(500).json({
            message: error.message || "Internal server error during login"
        });
    }
}

async function logoutUser(req,res) {
    try {
        const token = req.cookies.token;

        if(token) {
            await blacklistModel.create({token})
        }

        res.clearCookie("token", cookieOptions);
        
        return res.status(200).json({
            message : "User logged out successfully"
        })
    } catch (error) {
        console.error("logoutUser error:", error);
        return res.status(500).json({
            message: error.message || "Internal server error during logout"
        })
    }
}

async function getMe(req,res) {
    try {
        const user = await userModel.findById(req.user.id)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        return res.status(200).json({
            message: "user fetched successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    } catch (error) {
        console.error("getMe error:", error);
        return res.status(500).json({
            message: error.message || "Internal server error fetching user profile"
        })
    }
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getMe
}
