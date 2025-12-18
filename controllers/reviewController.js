const Review = require('../models/Review');
const Movie = require('../models/Movie');
const { reviewSchema } = require('../validators');

exports.getAllReviews = async (req, res) => {
    try {
        const reviews = await Review.find().populate('movie_id');
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getReviewById = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id).populate('movie_id');
        if (!review) return res.status(404).json({ message: 'Review not found' });
        res.json(review);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createReview = async (req, res) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    // Validate Movie exists
    try {
        const movie = await Movie.findById(req.body.movie_id);
        if (!movie) return res.status(400).json({ message: 'Invalid Movie ID' });
    } catch (err) {
        return res.status(400).json({ message: 'Invalid Movie ID format' });
    }

    const review = new Review(req.body);
    try {
        const newReview = await review.save();
        res.status(201).json(newReview);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.updateReview = async (req, res) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    try {
        const review = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!review) return res.status(404).json({ message: 'Review not found' });
        res.json(review);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteReview = async (req, res) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);
        if (!review) return res.status(404).json({ message: 'Review not found' });
        res.json({ message: 'Review deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
