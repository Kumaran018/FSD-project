// Authentication Context - Manages user state and JWT token
import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create context
export const AuthContext = createContext();

/**
 * AuthProvider Component
 * Provides authentication state and methods to all child components
 */
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // API base URL
    const API_URL = 'http://localhost:5000/api';

    // Check if user is logged in on component mount
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Set default authorization header
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            // Get user details
            getCurrentUser();
        } else {
            setLoading(false);
        }
    }, []);

    /**
     * Get current logged-in user details
     */
    const getCurrentUser = async () => {
        try {
            const response = await axios.get(`${API_URL}/auth/me`);
            setUser(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error getting user:', error);
            localStorage.removeItem('token');
            delete axios.defaults.headers.common['Authorization'];
            setLoading(false);
        }
    };

    /**
     * Register a new user
     */
    const register = async (name, email, password, role) => {
        try {
            const response = await axios.post(`${API_URL}/auth/register`, {
                name,
                email,
                password,
                role,
            });

            // Save token to localStorage
            localStorage.setItem('token', response.data.token);

            // Set authorization header
            axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;

            // Set user state
            setUser(response.data);

            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed',
            };
        }
    };

    /**
     * Login user
     */
    const login = async (email, password) => {
        try {
            const response = await axios.post(`${API_URL}/auth/login`, {
                email,
                password,
            });

            // Save token to localStorage
            localStorage.setItem('token', response.data.token);

            // Set authorization header
            axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;

            // Set user state
            setUser(response.data);

            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed',
            };
        }
    };

    /**
     * Logout user
     */
    const logout = () => {
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['Authorization'];
        setUser(null);
    };

    // Context value
    const value = {
        user,
        loading,
        register,
        login,
        logout,
        API_URL,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
