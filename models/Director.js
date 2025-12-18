const mongoose = require('mongoose');

const DirectorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    birth_date: {
        type: Date
    },
    nationality: {
        type: String
    }
});

module.exports = mongoose.model('Director', DirectorSchema);
