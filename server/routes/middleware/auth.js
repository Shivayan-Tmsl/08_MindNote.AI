//This code protects routes so that only logged-in users (with a valid JWT token) can access them
//Middleware is a function that runs between the request and the response.
//Before allowing:

//GET /api/notes


//Middleware checks:
//👉 “Is this user logged in?”

//If yes → continue
//If no → stop request
import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

const authMiddleware = (req, res, next) => {
  const token = req.header("auth-token");

  if (!token) {
    return res.status(401).json({ message: "No token, access denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

export default authMiddleware;