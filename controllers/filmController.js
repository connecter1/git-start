import { createFilm, findAllFilms, findFilmById } from "../models/filmModel.js";

export const getAllFilms = async (req, res, next) => {
  try {
    const films = await findAllFilms();
    res.json({ success: true, films });
  } catch (err) {
    next(err);
  }
};

export const getFilm = async (req, res, next) => {
  try {
    const film = await findFilmById(req.params.id);
    if (!film) return res.status(404).json({ message: "Film not found" });
    res.json({ success: true, film });
  } catch (err) {
    next(err);
  }
};

export const postFilm = async (req, res, next) => {
  try {
    const { title, description, durationMin } = req.body;
    if (!title) return res.status(400).json({ message: "title is required" });

    await createFilm({ title, description, durationMin });
    res.status(201).json({ success: true, message: "Film created" });
  } catch (err) {
    next(err);
  }
};