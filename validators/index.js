const Joi = require('joi');

const directorSchema = Joi.object({
    name: Joi.string().required(),
    birth_date: Joi.date(),
    nationality: Joi.string()
});

const movieSchema = Joi.object({
    title: Joi.string().required(),
    director_id: Joi.string().required(), // Expecting ObjectId as string
    release_date: Joi.date(),
    genre: Joi.string(),
    summary: Joi.string()
});

const reviewSchema = Joi.object({
    movie_id: Joi.string().required(),
    reviewer_name: Joi.string(),
    rating: Joi.number().min(0).max(5).required(),
    comment: Joi.string()
});

module.exports = {
    directorSchema,
    movieSchema,
    reviewSchema
};
