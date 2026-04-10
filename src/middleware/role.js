import { ApiError } from "../utils/apiError.js";

export const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.user?.role;

    if (!userRole) {
      return next(new ApiError(403, "No role assigned to this user"));
    }

    if (!allowedRoles.includes(userRole)) {
      return next(
        new ApiError(
          403,
          `Access denied. Required role: ${allowedRoles.join(" or ")}`,
        ),
      );
    }

    next();
  };
};
