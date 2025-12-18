const Director = require('../models/Director');
const { directorSchema } = require('../validators');

exports.getAllDirectors = async (req, res) => {
    try {
        const directors = await Director.find();
        res.json(directors);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getDirectorById = async (req, res) => {
    try {
        const director = await Director.findById(req.params.id);
        if (!director) return res.status(404).json({ message: 'Director not found' });
        res.json(director);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createDirector = async (req, res) => {
    const { error } = directorSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const director = new Director(req.body);
    try {
        const newDirector = await director.save();
        res.status(201).json(newDirector);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.updateDirector = async (req, res) => {
    const { error } = directorSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    try {
        const director = await Director.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!director) return res.status(404).json({ message: 'Director not found' });
        res.json(director);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteDirector = async (req, res) => {
    try {
        const director = await Director.findByIdAndDelete(req.params.id);
        if (!director) return res.status(404).json({ message: 'Director not found' });
        res.json({ message: 'Director deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
