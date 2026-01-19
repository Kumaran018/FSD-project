// Course Details Page - View full course information
import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const CourseDetails = () => {
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [enrollLoading, setEnrollLoading] = useState(false);
    const [enrollSuccess, setEnrollSuccess] = useState('');

    const { id } = useParams();
    const navigate = useNavigate();
    const { user, API_URL } = useContext(AuthContext);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch course details
                const courseRes = await axios.get(`${API_URL}/courses/${id}`);
                setCourse(courseRes.data);

                // Check enrollment status if user is a student
                if (user && user.role === 'student') {
                    const statusRes = await axios.get(`${API_URL}/enrollments/check/${id}`);
                    setIsEnrolled(statusRes.data.isEnrolled);
                }

                setLoading(false);
            } catch (error) {
                setError(error.response?.data?.message || 'Failed to fetch data');
                setLoading(false);
            }
        };

        fetchData();
    }, [id, API_URL, user]);

    const handleEnroll = async () => {
        if (!window.confirm(`Are you sure you want to enroll in ${course.courseName}?`)) return;

        setEnrollLoading(true);
        try {
            await axios.post(`${API_URL}/enrollments`, { courseId: id });
            setEnrollSuccess('🎉 Successfully enrolled! Redirecting to your learning dashboard...');
            setIsEnrolled(true);

            // Redirect after 2 seconds
            setTimeout(() => {
                navigate('/my-enrollments');
            }, 2000);
        } catch (error) {
            alert(error.response?.data?.message || 'Enrollment failed');
        } finally {
            setEnrollLoading(false);
        }
    };

    if (loading) return <div className="dashboard-container">Loading course details...</div>;

    if (error) return (
        <div className="dashboard-container">
            <div className="error-message">{error}</div>
            <button onClick={() => navigate(-1)} className="btn-secondary" style={{ width: 'auto' }}>
                Go Back
            </button>
        </div>
    );

    if (!course) return <div className="dashboard-container">Course not found</div>;

    return (
        <div className="dashboard-container">
            <button onClick={() => navigate(-1)} className="btn-secondary" style={{ width: 'auto', marginBottom: '1rem' }}>
                ← Back to Dashboard
            </button>

            {enrollSuccess && <div className="success-message">{enrollSuccess}</div>}

            <div className="detail-card">
                <div className="detail-header">
                    <div className="detail-title-group">
                        <h1>{course.courseName}</h1>
                        <span className="course-code-large">{course.courseCode}</span>
                    </div>
                    <div className="detail-meta-top">
                        <span className="meta-badge">📅 Created: {new Date(course.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>

                <div className="detail-content">
                    <div className="detail-section">
                        <h3>About this Course</h3>
                        <p className="description-text">{course.description}</p>
                    </div>

                    <div className="detail-grid">
                        <div className="detail-item">
                            <strong>📚 Duration</strong>
                            <p>{course.duration}</p>
                        </div>

                        <div className="detail-item">
                            <strong>👨‍🏫 Instructor</strong>
                            <p>{course.teacherName}</p>
                        </div>

                        <div className="detail-item">
                            <strong>📧 Contact</strong>
                            <p>{course.createdBy?.email}</p>
                        </div>
                    </div>

                    {/* Enroll Button for students */}
                    {user && user.role === 'student' && (
                        <div className="action-section">
                            {isEnrolled ? (
                                <button
                                    className="btn-success"
                                    onClick={() => navigate('/my-enrollments')}
                                    style={{ backgroundColor: '#10b981', color: 'white', padding: '1rem 2rem', border: 'none', borderRadius: '0.5rem', fontSize: '1.2rem', cursor: 'pointer' }}
                                >
                                    ✅ You are Enrolled (Go to My Learning)
                                </button>
                            ) : (
                                <button
                                    className="btn-primary"
                                    onClick={handleEnroll}
                                    disabled={enrollLoading}
                                    style={{ padding: '1rem 3rem', fontSize: '1.25rem' }}
                                >
                                    {enrollLoading ? 'Enrolling...' : 'Enroll Now'}
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;
