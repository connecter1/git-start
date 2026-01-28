import { Router } from "express";
import { getAllFilms, getFilm, postFilm } from "../controllers/filmController.js";

const router = Router();

router.get("/", getAllFilms);
router.get("/:id", getFilm);
router.post("/", postFilm);

export default router;