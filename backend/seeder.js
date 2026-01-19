const mongoose = require('mongoose');
const dotenv = require('dotenv');
// Removed unused import
const User = require('./models/User');
const Course = require('./models/Course');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        // Clear existing data
        await Course.deleteMany();
        await User.deleteMany();

        console.log('Deleted existing data...');

        // Create Users
        const createdUsers = await User.create([
            {
                name: 'Admin User',
                email: 'admin@gmail.com',
                password: 'password', // Will be hashed by pre-save middleware
                role: 'admin',
            },
            {
                name: 'John Teacher',
                email: 'teacher@gmail.com',
                password: 'password',
                role: 'teacher',
            },
            {
                name: 'Jane Student',
                email: 'student@gmail.com',
                password: 'password',
                role: 'student',
            },
        ]);

        const teacher = createdUsers[1]; // Get the teacher user

        // Create Courses
        const sampleCourses = [
            {
                courseName: 'Full Stack Web Development',
                courseCode: 'FSW101',
                description: 'Learn MERN stack from scratch to advanced. Covers MongoDB, Express, React, and Node.js with hands-on projects.',
                duration: '12 Weeks',
                teacherName: teacher.name,
                createdBy: teacher._id,
            },
            {
                courseName: 'Introduction to Algorithms',
                courseCode: 'CS201',
                description: 'Master data structures and algorithms using JavaScript. Essential for coding interviews and efficient programming.',
                duration: '8 Weeks',
                teacherName: teacher.name,
                createdBy: teacher._id,
            },
            {
                courseName: 'UI/UX Design Fundamentals',
                courseCode: 'DES101',
                description: 'Learn the principles of user interface and user experience design. Create beautiful and functional web designs.',
                duration: '6 Weeks',
                teacherName: teacher.name,
                createdBy: teacher._id,
            },
        ];

        await Course.insertMany(sampleCourses);

        console.log('✅ Data Imported!');
        console.log('Login credentials:');
        console.log('Admin: admin@gmail.com / password');
        console.log('Teacher: teacher@gmail.com / password');
        console.log('Student: student@gmail.com / password');

        process.exit();
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Course.deleteMany();
        await User.deleteMany();

        console.log('🔴 Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
