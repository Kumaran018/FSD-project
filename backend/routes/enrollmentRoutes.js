const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const { protect, authorize } = require('../middleware/authMiddleware'); // authMiddleware exports protect. authorize is in roleMiddleware... wait, let me check.

// Checking imports
/**
 * Note: standard pattern used in this project:
 * const { protect } = require('../middleware/authMiddleware');
 * const { authorize } = require('../middleware/roleMiddleware');
 */

// Re-importing correctly
const { protect: protectAuth } = require('../middleware/authMiddleware');
const { authorize: authorizeRole } = require('../middleware/roleMiddleware');

// Enroll in a course
router.post('/', protectAuth, authorizeRole('student'), async (req, res) => {
    try {
        const { courseId } = req.body;

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        // Check if already enrolled
        const existingEnrollment = await Enrollment.findOne({
            student: req.user._id,
            course: courseId,
        });

        if (existingEnrollment) {
            return res.status(400).json({ message: 'You are already enrolled in this course' });
        }

        const enrollment = await Enrollment.create({
            student: req.user._id,
            course: courseId,
        });

        res.status(201).json(enrollment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get my enrolled courses
router.get('/my-enrollments', protectAuth, authorizeRole('student'), async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.user._id })
            .populate({
                path: 'course',
                select: 'courseName courseCode description duration teacherName',
                populate: {
                    path: 'createdBy',
                    select: 'name email',
                },
            });

        res.json(enrollments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Check if enrolled in specific course
router.get('/check/:courseId', protectAuth, authorizeRole('student'), async (req, res) => {
    try {
        const enrollment = await Enrollment.findOne({
            student: req.user._id,
            course: req.params.courseId,
        });

        res.json({ isEnrolled: !!enrollment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
