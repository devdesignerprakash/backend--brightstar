import { ApiError } from "../utils/apiError.js";
import jwt from 'jsonwebtoken';
import { EnvConfigurations } from "../utils/constants.js";

export const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new ApiError(401, "No token provided"));
    }
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, EnvConfigurations.ACCESS_TOKEN_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return next(new ApiError(401, "Invalid or expired token"));
  }
};