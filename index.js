import express from "express";
import jwt from "jsonwebtoken";
import mng from "mongoose";

// validation
import { registerValidation } from "./validations/auth.js";
import { validationResult } from "express-validator";

import User from "./models/user.js";
import argon2 from "argon2";

mng
  .connect(
    "mongodb+srv://kiselovtimofej_db_user:wwwwww@blog.chaas9v.mongodb.net/blog",
  )
  .then(() => {
    console.log("Connected");
  })
  .catch((error) => console.log("Error conection", error));

const app = express();

app.use(express.json());

app.post("/auth/login", registerValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array());
    }

    const hashedPassword = await argon2.hash(req.body.password);
    const user = await User.create({
      email: req.body.email,
      name: req.body.name,
      hashedPassword,
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.listen(5000, (error) => {
  if (error) {
    return console.log(error);
  }

  console.log("Run");
});
