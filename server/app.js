require("dotenv").config()
const express = require("express")
const cookieParser = require("cookie-parser")
const connectDB = require("./src/config/db")
const authRoutes = require("./src/routes/authRoutes")
const interviewRoutes = require("./src/routes/interviewRoutes")
const cors = require("cors")

const app = express();

app.use(cors({
    origin: true,
    credentials: true
}));


app.use(express.json())
app.use(cookieParser())

app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        return res.status(503).json({
            message: "Database connection failed. Please ensure MongoDB Atlas Network Access has 0.0.0.0/0 (Allow access from anywhere) enabled."
        });
    }
});

app.use("/api/auth",authRoutes)
app.use("/api/ai",interviewRoutes )


module.exports = app
