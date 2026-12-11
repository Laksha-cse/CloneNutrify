const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const userRoutes = require('./Routes/userRoutes');
const trackRoutes = require('./Routes/trackRoutes');
const foodRoutes = require('./Routes/foodRoutes');

const app = express();

// Apply security and middleware to every route
app.use(express.json());
app.use(
    helmet({
        contentSecurityPolicy: false,
    })
);
app.use(cors());

// API routes
app.use("/api/users", userRoutes);
app.use("/api/tracks", trackRoutes);
app.use("/api/foods", foodRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Nutrify Backend is running successfully!' });
});

app.use('/api', (req, res) => {
    res.status(404).json({ message: 'API endpoint not found' });
});

// Serve built React frontend and SPA fallback for client-side routes (e.g. /my-track)
const frontendDistPath = path.join(__dirname, 'frontend', 'dist');
app.use(express.static(frontendDistPath));

app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(frontendDistPath, 'index.html'));
});

module.exports = app;
