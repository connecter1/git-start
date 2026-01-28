import {findAllSeatsWithAvailability, findSeatWithAvailabilityById,createReservation,findReservationHistory} from "../models/seatModel.js";

export const getAllSeats = async (req, res, next) => {
  try {
    const f = req.query.f;
    if (!f) return res.status(400).json({ message: "f is required" });

    const seats = await findAllSeatsWithAvailability(f);
    res.json({ success: true, seats });
  } catch (err) {
    next(err);
  }
};

export const getSingleSeat = async (req, res, next) => {
  try {
    const seatId = req.params.id;
    const f = req.query.f;

    if (!f) return res.status(400).json({ message: "f is required" });

    const seat = await findSeatWithAvailabilityById(seatId, f);
    if (!seat) return res.status(404).json({ message: "Seat not found" });

    res.json({ success: true, seat });
  } catch (err) {
    next(err);
  }
};

export const bookSeat = async (req, res, next) => {
  const seatId = req.params.id;
  const f = req.query.f;

  if (!f) return res.status(400).json({ message: "f is required" });

  try {
    const result = await createReservation(req.user.userId, f, seatId);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Seat not found or not active" });
    }

    return res.status(201).json({
      success: true,
      message: "Seat booked successfully",
      seatId,
      f
    });
  } catch (err) {
    if (err?.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Seat already booked for this film" });
    }
    next(err);
  }
};

const pad2 = (n) => String(n).padStart(2, "0");

const formatHistoryLine = (row) => {
  const d = new Date(row.created_at);
  const hh = pad2(d.getHours());
  const mm = pad2(d.getMinutes());
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear();

  return `${row.username} booked seat ${row.row_no}/${row.seat_no} for "${row.film_title}" at ${hh}:${mm} ${day}.${pad2(month)}.${year}`;
};

export const getReservationHistory = async (req, res, next) => {
  try {
    const limit = req.query.limit ?? 50;
    const f = req.query.f ?? null;

    const history = await findReservationHistory({ limit, f });

    const items = history.map((r) => ({
      id: r.id,
      userId: r.user_id,
      f: r.film_id,
      seatId: r.seat_id,
      createdAt: r.created_at,
      text: formatHistoryLine(r),
    }));

    res.json({ success: true, history: items });
  } catch (err) {
    next(err);
  }
};