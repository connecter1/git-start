import Joi from "joi";

export const postCreateSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
});

export const postUpdateSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
});
