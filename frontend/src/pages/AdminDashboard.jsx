// Admin Dashboard - Manage users and assign roles
import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const { user, logout, API_URL } = useContext(AuthContext);
    const navigate = useNavigate();

    /**
     * Fetch all users on component mount
     */
    useEffect(() => {
        fetchUsers();
    }, []);

    /**
     * Fetch all users from API
     */
    const fetchUsers = async () => {
        try {
            const response = await axios.get(`${API_URL}/users`);
            setUsers(response.data);
            setLoading(false);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to fetch users');
            setLoading(false);
        }
    };

    /**
     * Update user role
     */
    const updateUserRole = async (userId, newRole) => {
        try {
            setError('');
            setSuccessMessage('');

            await axios.put(`${API_URL}/users/${userId}/role`, { role: newRole });

            // Update local state
            setUsers(
                users.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
            );

            setSuccessMessage('User role updated successfully!');
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to update role');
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
                    <h1>👨‍💼 Admin Dashboard</h1>
                    <p>Welcome, {user?.name}!</p>
                </div>
                <button onClick={handleLogout} className="btn-secondary">
                    Logout
                </button>
            </div>

            {error && <div className="error-message">{error}</div>}
            {successMessage && <div className="success-message">{successMessage}</div>}

            <div className="dashboard-content">
                <h2>User Management</h2>
                <p className="subtitle">Total Users: {users.length}</p>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Current Role</th>
                                <th>Change Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => (
                                <tr key={u._id}>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                    <td>
                                        <span className={`role-badge role-${u.role}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td>
                                        <select
                                            value={u.role}
                                            onChange={(e) => updateUserRole(u._id, e.target.value)}
                                            className="role-select"
                                            disabled={u._id === user?._id} // Can't change own role
                                        >
                                            <option value="student">Student</option>
                                            <option value="teacher">Teacher</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
