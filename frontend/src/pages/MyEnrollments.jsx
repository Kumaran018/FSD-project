// My Enrollments Page - View enrolled courses
import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const MyEnrollments = () => {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const { user, API_URL } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMyEnrollments();
    }, []);

    const fetchMyEnrollments = async () => {
        try {
            const response = await axios.get(`${API_URL}/enrollments/my-enrollments`);
            setEnrollments(response.data);
            setLoading(false);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to fetch enrollments');
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="dashboard-container">Loading...</div>;
    }

    return (
        <div className="dashboard-container">
            <button onClick={() => navigate('/student')} className="btn-secondary" style={{ width: 'auto', marginBottom: '1rem' }}>
                ← Back to Dashboard
            </button>
            <div className="dashboard-header" style={{ flexDirection: 'column', alignItems: 'flex-start', border: 'none' }}>
                <h1>📚 My Learning</h1>
                <p>Courses you are currently enrolled in</p>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="courses-grid">
                {enrollments.length === 0 ? (
                    <div className="no-data" style={{ width: '100%' }}>
                        <p>You haven't enrolled in any courses yet.</p>
                        <button onClick={() => navigate('/student')} className="btn-primary" style={{ width: 'auto', marginTop: '1rem' }}>
                            Browse Courses
                        </button>
                    </div>
                ) : (
                    enrollments.map((enrollment) => (
                        <div
                            key={enrollment._id}
                            className="course-card"
                            onClick={() => navigate(`/course/${enrollment.course._id}`)}
                            style={{ cursor: 'pointer', borderLeft: '4px solid #10b981' }}
                        >
                            <div className="course-header">
                                <h3>{enrollment.course.courseName}</h3>
                                <span className="course-code">{enrollment.course.courseCode}</span>
                            </div>
                            <p>{enrollment.course.description.substring(0, 80)}...</p>
                            <div className="course-meta">
                                <div className="course-info">
                                    <strong>Enrolled:</strong> {new Date(enrollment.enrolledAt).toLocaleDateString()}
                                </div>
                                <div className="teacher-info">
                                    <strong>👨‍🏫 Instructor:</strong> {enrollment.course.teacherName}
                                </div>
                            </div>
                            <div style={{ marginTop: '1rem' }}>
                                <span className="role-badge role-student">Active</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default MyEnrollments;
