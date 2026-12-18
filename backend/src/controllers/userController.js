
const { randomUUID } = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const users = require("../data/userStore");

// REGISTER
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, role, phone } = req.body;

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = Array.from(users.values())
            .find(u => u.email === normalizedEmail);

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = {
            id: randomUUID(),
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role,
            phone: phone || null,
            createdAt: new Date().toISOString()
        };

        users.set(user.id, user);

        const token = jwt.sign(
            {
                userId: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        const { password: removedPassword, ...safeUser } = user;

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            token,
            data: safeUser
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};

// LOGIN
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const normalizedEmail = email.toLowerCase().trim();

        const user = Array.from(users.values())
            .find(u => u.email === normalizedEmail);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                userId: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
        );

        const { password: removedPassword, ...safeUser } = user;

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            data: safeUser
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};

// GET MY PROFILE
exports.getMyProfile = (req, res) => {
    const user = users.get(req.user.userId);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    const { password, ...safeUser } = user;

    return res.status(200).json({
        success: true,
        data: safeUser
    });
};
