const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    try {

        const authHeader =
            req.headers.authorization;

        console.log(
            "Authorization Header:",
            authHeader
        );

        if (!authHeader) {

            return res.status(401).json({
                message: "Token Missing"
            });

        }

        if (
            !authHeader.startsWith(
                "Bearer "
            )
        ) {

            return res.status(401).json({
                message:
                "Invalid Authorization Format"
            });

        }

        const token =
            authHeader.split(" ")[1];

        console.log(
            "Token:",
            token
        );

        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        console.log(
            "Decoded User:",
            decoded
        );

        req.user = decoded;

        next();

    } catch (error) {

        console.error(
            "JWT ERROR:",
            error.message
        );

        return res.status(401).json({
            message: "Invalid Token"
        });

    }

};

module.exports = authMiddleware;