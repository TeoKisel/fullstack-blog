import { body } from "express-validator";

export const registerValidation = [
  body("email", "Must be real email address").isEmail(),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Must be at least 8 characters")
    .isLength({ max: 16 })
    .withMessage("Must not be more than 16 characters"),
  body("name", "Type your name").isLength({ min: 3 }),
  body("avatar").optional().isURL(),
];
