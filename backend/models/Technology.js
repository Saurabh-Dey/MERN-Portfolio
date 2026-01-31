const mongoose = require('mongoose');

const TechnologySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    icon: {
        type: String, // Icon class or URL
    },
    category: {
        type: String,
        enum: ['Frontend', 'Backend', 'Languages', 'Databases', 'Tools', 'Other'],
        default: 'Other',
    },
    proficiency: {
        type: Number,
        min: 0,
        max: 100,
        default: 50,
    }
}, { timestamps: true });

module.exports = mongoose.model('Technology', TechnologySchema);
