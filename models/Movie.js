const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    director_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Director',
        required: true
    },
    release_date: {
        type: Date
    },
    genre: {
        type: String
    },
    summary: {
        type: String
    }
});

module.exports = mongoose.model('Movie', MovieSchema);
