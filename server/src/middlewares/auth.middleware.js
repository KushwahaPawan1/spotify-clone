const jwt = require("jsonwebtoken");

function verify(req, res, roles, next) {
    const token = req.cookies?.token;
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    if (!roles.includes(decoded.role)) {
        return res.status(403).json({ message: "You don't have access" });
    }
    req.user = decoded;
    next();
}

const authArtist = (req, res, next) => verify(req, res, ["artist"], next);
const authUser = (req, res, next) => verify(req, res, ["user", "artist"], next);

module.exports = { authArtist, authUser };