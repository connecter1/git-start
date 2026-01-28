import tokenUtils from "../utils/tokenUtils.js";
const { verifyToken } = tokenUtils;

export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Missing" });
    }

    const token = authHeader.split(" ")[1];
    const data = verifyToken(token);
    req.user = data;
    return next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};