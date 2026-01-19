// Course Routes - Teacher and Student routes
const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

/**
 * @route   GET /api/courses
 * @desc    Get all courses (Students can view)
 * @access  Private
 */
router.get('/', protect, async (req, res) => {
    try {
        // Get all courses and populate createdBy (teacher) information
        const courses = await Course.find({}).populate('createdBy', 'name email');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @route   POST /api/courses
 * @desc    Create a new course (Teacher only)
 * @access  Private/Teacher
 */
router.post('/', protect, authorize('teacher', 'admin'), async (req, res) => {
    try {
        const { courseName, courseCode, description, duration, teacherName } = req.body;

        // Validate input
        if (!courseName || !courseCode || !description || !duration || !teacherName) {
            return res.status(400).json({ message: 'Please add all fields' });
        }

        // Create course with current user as teacher
        const course = await Course.create({
            courseName,
            courseCode,
            description,
            duration,
            teacherName,
            createdBy: req.user._id, // Set current user as teacher
        });

        // Populate teacher info before sending response
        const populatedCourse = await Course.findById(course._id).populate(
            'createdBy',
            'name email'
        );

        res.status(201).json(populatedCourse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @route   GET /api/courses/my-courses
 * @desc    Get courses created by logged-in teacher
 * @access  Private/Teacher
 */
router.get('/my-courses', protect, authorize('teacher', 'admin'), async (req, res) => {
    try {
        // Get courses where createdBy is current user
        const courses = await Course.find({ createdBy: req.user._id }).populate(
            'createdBy',
            'name email'
        );
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @route   GET /api/courses/:id
 * @desc    Get single course details
 * @access  Private
 */
router.get('/:id', protect, async (req, res) => {
    try {
        const course = await Course.findById(req.params.id).populate('createdBy', 'name email');

        if (course) {
            res.json(course);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/**
 * @route   DELETE /api/courses/:id
 * @desc    Delete a course (Teacher only - own courses)
 * @access  Private/Teacher
 */
router.delete('/:id', protect, authorize('teacher', 'admin'), async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (course) {
            // Check if current user is the creator of this course (or admin)
            if (
                course.createdBy.toString() !== req.user._id.toString() &&
                req.user.role !== 'admin'
            ) {
                return res.status(403).json({ message: 'Not authorized to delete this course' });
            }

            await course.deleteOne();
            res.json({ message: 'Course removed' });
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
