import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string()
    .pattern(/^[A-Z][a-zA-Z]*$/)
    .required()
    .messages({
      "string.pattern.base":
        "Name must start with a capital letter"
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Email must contain @ and be valid"
    }),

  password: Joi.string()
    .pattern(/^[A-Z].{7,}$/)
    .required()
    .messages({
      "string.pattern.base":
        "Password must be at least 8 characters and start with a capital letter"
    })

});


export const loginSchema = Joi.object({

  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .required()

});
