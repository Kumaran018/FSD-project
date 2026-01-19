// Protected Route Component - Redirects to login if not authenticated
import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * Protects routes that require authentication
 * @param {Array} allowedRoles - Array of roles allowed to access this route
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useContext(AuthContext);

    // Show loading while checking authentication
    if (loading) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>Loading...</h2>
            </div>
        );
    }

    // Redirect to login if not authenticated
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Check if user has required role
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>⛔ Access Denied</h2>
                <p>You don't have permission to access this page.</p>
                <p>Your role: <strong>{user.role}</strong></p>
            </div>
        );
    }

    // User is authenticated and has required role
    return children;
};

export default ProtectedRoute;
