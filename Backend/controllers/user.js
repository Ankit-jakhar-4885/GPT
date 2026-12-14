import User from "../models/user.js";

const renderSignupForm = (req, res) => {
    res.json({ message: "Signup page" });
};

const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const newUser = new User({
            username,
            email
        });

        const registeredUser = await User.register(
            newUser,
            password
        );

        res.status(201).json({
            success: true,
            user: registeredUser
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const renderLoginForm = (req, res) => {
    res.json({ message: "Login page" });
};

const login = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Logged in successfully",
        user: req.user
    });
};

const logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });
    });
};

export default {
    renderSignupForm,
    signup,
    renderLoginForm,
    login,
    logout
};
