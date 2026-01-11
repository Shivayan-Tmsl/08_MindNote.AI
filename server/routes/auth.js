//auth route
import express from "express";
import User from "../mongodb/models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;




//signup
router.post("/signup", async(req,res) =>{
    try {
        const {name, email, password} = req.body;
        const existing = await User.findOne({email});
        if(existing) return res.json({success: false, message:"Email already exists"});

        const hashed = await bcrypt.hash(password,10);

        const user = await User.create({name, email, password: hashed});

        return res.json({success: true, message:"User created successfully"})
    } catch (error) {
        return res.status(500).json({ success: false, message: "Server error" });
        
    }


});

//login
router.post("/login", async(req,res) => {
    try {
        const {email, password} = req.body;

        const user = await User.findOne({email});
        if(!user) return res.json({success: false, message: "Invalid credentials"});

        const match = await bcrypt.compare(password, user.password);
        if(!match) return res.json({success: false, message: "Invalid credentials"});

        const token = jwt.sign({id: user._id}, JWT_SECRET, {expiresIn: "7d"});//jwt.sign(payload, secret, options) → creates a token.
        
                                                                              //Payload: { id: user._id } → we include the user ID in the token so we can identify the user later.

                                                                              //Expires in 7d → token will be valid for 7 days.

        return res.json({success: true, token, user:{id: user._id, name: user.name}});
    } catch (err) {
        return res.status(500).json({ success: false, message: "Server error" });
        
    }
});

export default router;