import mng from "mongoose";

const userSchema = new mng.Schema(
  {
    email: {
      type: String,
      require: true,
      unique: true,
    },
    name: {
      type: String,
      require: true,
    },
    hashedPassword: {
      type: String,
      require: true,
    },
    avatar: String,
  },
  {
    timestamps: true,
  },
);

export default mng.model('User', userSchema)
