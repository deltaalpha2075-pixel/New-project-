const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        // पुराना options हटाइयो, अब यति मात्र पर्याप्त छ
        const conn = await mongoose.connect(process.env.MONGODB_URI);

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        console.log(`✅ Database: ${conn.connection.name}`);
        console.log(`✅ MongoDB Version: ${conn.version}`);
        
        return conn;
    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;