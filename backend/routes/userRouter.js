import express from "express";
import { getUser, loginUser, registerUser, updateUser } from "../controllers/userController.js";
import protect from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";
const userRouter = express.Router();

userRouter.post("/login", loginUser);
userRouter.post("/register", registerUser);
userRouter.patch("/update",protect, updateUser);
userRouter.get('/profile',protect, getUser)
userRouter.post("/uploadImage",protect, upload.single("image"), (req, res) => {
  console.log('STEP 1')

  try {
    if (!req.file) {
      return res.status(400).json({ message: "IMAGE UPLOAD FAILED" });
    }
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${
      req.file.filename
    }`;
    console.log('IMAGE UPLOADED ',imageUrl)


    res.status(200).json({ imageUrl });
  } catch (error) {}
});

export default userRouter;
