const Movie = require('../models/Movie');
const Director = require('../models/Director');
const { movieSchema } = require('../validators');

exports.getAllMovies = async (req, res) => {
    try {
        const movies = await Movie.find().populate('director_id');
        res.json(movies);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id).populate('director_id');
        if (!movie) return res.status(404).json({ message: 'Movie not found' });
        res.json(movie);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createMovie = async (req, res) => {
    const { error } = movieSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    // Validate Director exists
    try {
        const director = await Director.findById(req.body.director_id);
        if (!director) return res.status(400).json({ message: 'Invalid Director ID' });
    } catch (err) {
        return res.status(400).json({ message: 'Invalid Director ID format' });
    }

    const movie = new Movie(req.body);
    try {
        const newMovie = await movie.save();
        res.status(201).json(newMovie);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.updateMovie = async (req, res) => {
    const { error } = movieSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!movie) return res.status(404).json({ message: 'Movie not found' });
        res.json(movie);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) return res.status(404).json({ message: 'Movie not found' });
        res.json({ message: 'Movie deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
