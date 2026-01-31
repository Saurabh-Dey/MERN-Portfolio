const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String, // URL or path to image
        required: true,
    },
    technologies: {
        type: [String],
        required: true,
    },
    liveLink: {
        type: String,
    },
    repoLink: {
        type: String,
    },
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
