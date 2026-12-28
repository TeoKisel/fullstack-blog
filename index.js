import express from "express";
import jwt from "jsonwebtoken";
import mng from "mongoose";
import { error } from "node:console";

mng
  .connect(
    "mongodb+srv://kiselovtimofej_db_user:wwwwww@blog.chaas9v.mongodb.net/",
  )
  .then(() => {
    console.log("Connected");
  })
  .catch((error) => console.log("Error conection", error));

const app = express();

app.use(express.json());

const users = [
  {
    name: "user1",
    age: 13,
  },
];

app.get("/users", (req, res) => {

});

app.post("/auth/login", (req, res) => {

});

app.listen(5000, (error) => {
  if (error) {
    return console.log(error);
  }

  console.log("Run");
});
