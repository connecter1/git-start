import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import "./migrate.js";
import seatRoutes from "./routes/seatRoutes.js";
import filmRoutes from "./routes/filmRoutes.js";

dotenv.config();
const app = express();

app.use(bodyParser.json());

app.use("/auth", authRoutes);

app.use("/seats", seatRoutes);

app.use("/films", filmRoutes);

app.use(errorHandler);

export default app;