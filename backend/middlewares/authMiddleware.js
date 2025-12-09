import jwt from "jsonwebtoken";

import userModel  from "../models/userModel.js";

const protect = async (req, res, next) => {
  console.log('yahssjsoajaoa   kjhv')
  try {
    let token = req.headers.authorization;
    if (!token) return res.status(401).json({ message: "Unauthorized" });
    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
      const decoded =  jwt.verify(token, process.env.SECRET_KEY);
      console.log("token ->",token);
      const currUser = await userModel.findById(decoded.id).select("-password");
        console.log("currUser -------------> ",currUser)
      req.user = currUser;
      console.log(req.user)
  
      next();
    } else {
      return res.status(401).json({ message: "Unauthorized" });
    }
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: "Internal Server Error or Token Failed" },err.message);
  }
};

export default protect;;



