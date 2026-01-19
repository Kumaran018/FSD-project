// Student Dashboard - View available courses
import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const StudentDashboard = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const { user, logout, API_URL } = useContext(AuthContext);
    const navigate = useNavigate();

    /**
     * Fetch all courses on component mount
     */
    useEffect(() => {
        fetchCourses();
    }, []);

    /**
     * Fetch all available courses
     */
    const fetchCourses = async () => {
        try {
            const response = await axios.get(`${API_URL}/courses`);
            setCourses(response.data);
            setLoading(false);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to fetch courses');
            setLoading(false);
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
                    <h1>👨‍🎓 Student Dashboard</h1>
                    <p>Welcome, {user?.name}!</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => navigate('/my-enrollments')} className="btn-primary" style={{ marginTop: 0 }}>
                        📚 My Learning
                    </button>
                    <button onClick={handleLogout} className="btn-secondary" style={{ marginTop: 0 }}>
                        Logout
                    </button>
                </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="dashboard-content">
                <h2>Available Courses</h2>
                <p className="subtitle">
                    Browse and explore courses offered by our teachers
                </p>

                <div className="courses-grid">
                    {courses.length === 0 ? (
                        <p className="no-data">No courses available at the moment.</p>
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
                                    <div className="course-info">
                                        <strong>📚 Duration:</strong> {course.duration}
                                    </div>
                                    <div className="teacher-info">
                                        <strong>👨‍🏫 Instructor:</strong> {course.teacherName}
                                    </div>
                                    <small>
                                        Added: {new Date(course.createdAt).toLocaleDateString()}
                                    </small>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
