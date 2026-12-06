
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'comp3123_assignment2'
        });

        console.log('MongoDB connected successfully');
        console.log('Database: comp3123_assignment2');

    } catch (error) {
        console.error('MongoDB connection failed');
        process.exit(1);
    }
};

module.exports = connectDB;