import { v4 as uuidv4 } from "uuid";
import { createUser, getUserByEmail } from "../models/userModel.js";
import { encryptPassword, comparePassword } from "../utils/passwordUtils.js";
import jwt from "jsonwebtoken";
import Joi from "joi";

const registerSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(50).required(),
  email: Joi.string().email().required(),

  password: Joi.string().min(8).required(),
}).required();

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
}).required();

export const register = async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        message: "Invalid user input",
        details: error.details.map((d) => d.message),
      });
    }

    const { username, email, password } = value;

    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: "Email already in use" });
    }

    const userId = uuidv4();
    const encrypted = encryptPassword(password);
    await createUser(userId, username, email, encrypted);

    return res.status(201).json({
      message: "User registered successfully",
      userId,
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(400).json({
        message: "Invalid user input",
        details: error.details.map((d) => d.message),
      });
    }

    const { email, password } = value;

    const user = await getUserByEmail(email);
    if (!user || !comparePassword(password, user.password)) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    return res.json({
      message: "Login successful",
      token,
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (err) {
    next(err);
  }
};