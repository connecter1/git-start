import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import {getAllSeats,getSingleSeat,bookSeat,getReservationHistory} from "../controllers/seatController.js";

const router = express.Router();

router.use(authenticate);

router.get("/", getAllSeats);

router.get("/:id", getSingleSeat);

router.post("/:id/book", bookSeat);

router.get("/r/history", getReservationHistory);

export default router;