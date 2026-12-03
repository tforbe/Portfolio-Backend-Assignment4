import jwt from 'jsonwebtoken';


// Verifies that an incoming request contains a valid Bearer token header
export const requireAuth = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer')) {

            return res.status(401).json({ message:"no token provided" })
        }
        const token = authHeader.split(' ')[1];
        
        // Decrypts the token string using the secret key to authenticate the user session
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch {

        return res.status(401).json({ message:"token is invalid"})
    }
};

export const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        return res.status(403).json({ message: "Access denied: Admins only" });
    }
};