// Teacher Dashboard - Add and manage courses
import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const TeacherDashboard = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        courseName: '',
        courseCode: '',
        description: '',
        duration: '',
        teacherName: user?.name || '',
    });

    const { user, logout, API_URL } = useContext(AuthContext);
    const navigate = useNavigate();

    /**
     * Fetch teacher's courses on component mount
     */
    useEffect(() => {
        fetchMyCourses();
    }, []);

    /**
     * Fetch courses created by this teacher
     */
    const fetchMyCourses = async () => {
        try {
            const response = await axios.get(`${API_URL}/courses/my-courses`);
            setCourses(response.data);
            setLoading(false);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to fetch courses');
            setLoading(false);
        }
    };

    /**
     * Handle form input changes
     */
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    /**
     * Handle form submission - Add new course
     */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        if (!formData.courseName || !formData.courseCode || !formData.description || !formData.duration || !formData.teacherName) {
            setError('Please fill in all fields');
            return;
        }

        try {
            const response = await axios.post(`${API_URL}/courses`, formData);
            setCourses([...courses, response.data]);
            setSuccessMessage('Course added successfully!');
            setFormData({ courseName: '', courseCode: '', description: '', duration: '', teacherName: user?.name || '' });
            setShowForm(false);
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to add course');
        }
    };

    /**
     * Delete a course
     */
    const deleteCourse = async (courseId) => {
        if (!window.confirm('Are you sure you want to delete this course?')) {
            return;
        }

        try {
            await axios.delete(`${API_URL}/courses/${courseId}`);
            setCourses(courses.filter((c) => c._id !== courseId));
            setSuccessMessage('Course deleted successfully!');
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to delete course');
        }
    };

    /**
     * Handle logout
     */
    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (loading) {
        return <div className="dashboard-container">Loading...</div>;
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div>
                    <h1>👨‍🏫 Teacher Dashboard</h1>
                    <p>Welcome, {user?.name}!</p>
                </div>
                <button onClick={handleLogout} className="btn-secondary">
                    Logout
                </button>
            </div>

            {error && <div className="error-message">{error}</div>}
            {successMessage && <div className="success-message">{successMessage}</div>}

            <div className="dashboard-content">
                <div className="section-header">
                    <h2>My Courses</h2>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="btn-primary"
                    >
                        {showForm ? 'Cancel' : '+ Add New Course'}
                    </button>
                </div>

                {/* Add Course Form */}
                {showForm && (
                    <div className="course-form">
                        <h3>Add New Course</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="courseName">Course Name</label>
                                <input
                                    type="text"
                                    id="courseName"
                                    name="courseName"
                                    value={formData.courseName}
                                    onChange={handleChange}
                                    placeholder="e.g., Introduction to React"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="courseCode">Course Code</label>
                                <input
                                    type="text"
                                    id="courseCode"
                                    name="courseCode"
                                    value={formData.courseCode}
                                    onChange={handleChange}
                                    placeholder="e.g., CS101"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="description">Course Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe what students will learn..."
                                    rows="4"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="duration">Duration</label>
                                <input
                                    type="text"
                                    id="duration"
                                    name="duration"
                                    value={formData.duration}
                                    onChange={handleChange}
                                    placeholder="e.g., 8 weeks, 40 hours"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="teacherName">Teacher Name</label>
                                <input
                                    type="text"
                                    id="teacherName"
                                    name="teacherName"
                                    value={formData.teacherName}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                />
                            </div>

                            <button type="submit" className="btn-primary">
                                Add Course
                            </button>
                        </form>
                    </div>
                )}

                {/* Courses List */}
                <div className="courses-grid">
                    {courses.length === 0 ? (
                        <p className="no-data">No courses yet. Add your first course!</p>
                    ) : (
                        courses.map((course) => (
                            <div
                                key={course._id}
                                className="course-card"
                                onClick={() => navigate(`/course/${course._id}`)}
                                style={{ cursor: 'pointer' }}
                            >
                                <div className="course-header">
                                    <h3>{course.courseName}</h3>
                                    <span className="course-code">{course.courseCode}</span>
                                </div>
                                <p>{course.description.substring(0, 100)}...</p>
                                <div className="course-meta">
                                    <div>
                                        <strong>📚 Duration:</strong> {course.duration}
                                    </div>
                                    <div>
                                        <strong>👨‍🏫 Teacher:</strong> {course.teacherName}
                                    </div>
                                    <small>
                                        Created: {new Date(course.createdAt).toLocaleDateString()}
                                    </small>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation(); // Prevent card click
                                        deleteCourse(course._id);
                                    }}
                                    className="btn-danger"
                                >
                                    Delete
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
