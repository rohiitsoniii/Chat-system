import jwt from "jsonwebtoken";

 let JWT_SECRET = process.env.JWT_SECRET || "secret";

const verifyJwt = (req, res, next) => {
    const authHeader = req.headers.authorization ;
    if (!authHeader) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    const token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Forbidden" });
        }
        req.user = user;
        next();
    });
};

export default verifyJwt;