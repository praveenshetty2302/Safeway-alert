require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Routes
const authRoutes = require('./routes/auth');
const alertsRoutes = require('./routes/alerts');

app.use('/api/auth', authRoutes);
app.use('/api/alerts', alertsRoutes);

// Root route redirects to login
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// Database & Server Setup
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/accident_detection';

// Connection function
const start = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        if (require.main === module) {
            app.listen(PORT, () => {
                console.log(`🚀 Server running at http://localhost:${PORT}`);
            });
        }
    } catch (error) {
        console.error('❌ Database connection error:', error);
    }
};

start();

module.exports = app;
