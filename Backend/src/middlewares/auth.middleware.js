import jwt from "jsonwebtoken";
import User from "../modules/users/user.model.js";
import appError from "../utils/appError.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return next(appError("Authentication required", 401));
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user = await User.findById(decoded.userId).select(
      "_id name email timeZone"
    );

    if (!user) {
      return next(appError("User not found", 401));
    }

    req.user = user;

    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return next(appError("Invalid or expired token", 401));
    }

    next(error);
  }
};

export default authMiddleware;