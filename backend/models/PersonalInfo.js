const mongoose = require('mongoose');

const PersonalInfoSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    title: {
        type: String, // e.g., "Full Stack Developer"
        required: true,
    },
    bio: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
    },
    location: {
        type: String,
    },
    socialLinks: {
        linkedin: String,
        github: String,
        twitter: String,
        instagram: String
    },
    profileImage: {
        type: String, // URL/path
    },
    resume: {
        type: String, // URL/path to PDF
    }
}, { timestamps: true });

module.exports = mongoose.model('PersonalInfo', PersonalInfoSchema);
