const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
    degree: {
        type: String,
        required: true,
    },
    institution: {
        type: String,
        required: true,
    },
    duration: {
        type: String, // e.g., "2018 - 2022"
        required: true,
    },
    description: {
        type: String,
    },
    achievements: {
        type: [String],
    }
}, { timestamps: true });

module.exports = mongoose.model('Education', EducationSchema);
