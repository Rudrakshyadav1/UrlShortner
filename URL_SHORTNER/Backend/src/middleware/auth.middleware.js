import User from "../models/user.model.js";
import { tokenVerify } from "../utils/helper.js";

export const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: "Invalid token or Unauthorized access" });
  }

  try {
    const decoded = tokenVerify(token);
    const userId = decoded.userId || decoded._id;

    if (!userId) {
      return res.status(401).json({ message: "Invalid token or Unauthorized access" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ message: "Invalid token or Unauthorized access" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Authentication error:", error);
    return res.status(401).json({ message: "Invalid token or Unauthorized access" });
  }
};
