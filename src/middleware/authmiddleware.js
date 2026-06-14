import jwt from "jsonwebtoken";
import User from  "../models/User.js"

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
   
      token = req.headers.authorization.split(" ")[1];
  }
console.log("tokrn", token);

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }

  // this is the signature
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log("DECODED:", decoded);

      req.user = await User.findById(decoded.id).select("-password");
console.log("REQ.USER:", req.user);

      return next();
  }

const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Admin access only" });
  }
};
export { protect, admin };

export const optionalProtect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");
    } catch (error) {
      req.user = null;
    }
  }

  next();
};
  