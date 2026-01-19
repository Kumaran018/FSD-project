// Role-based Authorization Middleware
// Check if user has required role to access route

/**
 * Authorize specific roles
 * @param  {...string} roles - Allowed roles (e.g., 'admin', 'teacher')
 * @returns Middleware function
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        // Check if user exists (should be set by protect middleware)
        if (!req.user) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        // Check if user's role is in the allowed roles
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: `User role '${req.user.role}' is not authorized to access this route`,
            });
        }

        next(); // User has required role, continue
    };
};

module.exports = { authorize };
