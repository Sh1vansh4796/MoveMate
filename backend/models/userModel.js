import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, requred: true },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    phoneNo: {
      type: String,
      required: true,
    },
    address: {
      state: {
        type: String,
      },
      city: {
        type: String,
      },
    },
    profilePictureUrl: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);
const userModel = mongoose.models.user || mongoose.model("user", userSchema);
export default userModel;
