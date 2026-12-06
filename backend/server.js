
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const logger = require('./utils/logger');
const {
    notFound,
    errorHandler
} = require('./middleware/errorMiddleware');

const app = express();

const uploadsDirectory = path.join(__dirname, 'uploads');

fs.mkdirSync(uploadsDirectory, { recursive: true });

app.use(helmet());

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(logger);

app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({
    extended: true,
    limit: '100kb'
}));

app.use('/uploads', express.static(uploadsDirectory, {
    setHeaders: (res) => {
        res.setHeader(
            'Cross-Origin-Resource-Policy',
            'cross-origin'
        );
    }
}));

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        message: 'Too many requests. Please try again later.'
    }
});

app.use('/api', apiLimiter);

app.use('/api/v1/user', userRoutes);
app.use('/api/v1/emp', employeeRoutes);

app.get('/health', (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            status: 'ERROR',
            message: 'Database is unavailable'
        });
    }

    res.status(200).json({
        status: 'OK',
        message: 'Employee Management API is running',
        database: 'Connected'
    });
});

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    if (!process.env.JWT_SECRET || !process.env.MONGODB_URI) {
        console.error('Required environment variables are missing');
        process.exit(1);
    }

    await connectDB();

    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

if (require.main === module) {
    startServer();
}

module.exports = app;