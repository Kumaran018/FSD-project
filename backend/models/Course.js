// Course Model - Defines the structure of course data
const mongoose = require('mongoose');

/**
 * Course Schema
 * Fields: courseName, courseCode, description, duration, teacherName, createdBy (teacher reference)
 */
const courseSchema = new mongoose.Schema(
    {
        courseName: {
            type: String,
            required: [true, 'Please add a course name'],
            trim: true,
        },
        courseCode: {
            type: String,
            required: [true, 'Please add a course code'],
            trim: true,
            uppercase: true,
        },
        description: {
            type: String,
            required: [true, 'Please add a course description'],
        },
        duration: {
            type: String,
            required: [true, 'Please add course duration'],
            trim: true,
        },
        teacherName: {
            type: String,
            required: [true, 'Please add teacher name'],
            trim: true,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User', // Reference to User model (teacher)
            required: true,
        },
    },
    {
        timestamps: true, // Automatically add createdAt and updatedAt fields
    }
);

module.exports = mongoose.model('Course', courseSchema);
