const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to Database
connectDB();

// Middleware
app.use(express.json());
app.use(express.static('public'));

const directorRoutes = require('./routes/directorRoutes');

// Routes
app.use('/directors', directorRoutes);
const movieRoutes = require('./routes/movieRoutes');
app.use('/movies', movieRoutes);
const reviewRoutes = require('./routes/reviewRoutes');
app.use('/reviews', reviewRoutes);

app.get('/', (req, res) => {
    res.send('API Running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
