const express = require('express');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser');
app.use(express.json());
app.use(cookieParser());
const allowedOrigins = [
    'http://localhost:5173',
    'https://interviewly-2.onrender.com',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Interviewly API is running' });
});

// require all the routes here
const authRouter = require('./routes/app.routes');
const interviewRouter=require('./routes/interview.routes')

// using all the routes here
app.use('/api/auth', authRouter);
app.use("/api/interview",interviewRouter);

module.exports = app;