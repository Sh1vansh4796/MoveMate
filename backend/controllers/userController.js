import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
console.log(process.env.SECRET_KEY);
export const loginUser = async (req, res) => {
  console.log("login request")
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });
    console.log("login succesful", user);
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.log("Login error", err.message);
  }
};

export const registerUser = async (req, res) => {
  try {
    console.log("Hello Signup Request");
    const { name, email, password, phoneNo } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      name,
      email,
      phoneNo,
      password: hashedPassword,
    });
    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });
    return res.json({
      token,
      user: {
        name,
        email,
        phoneNo,
      },
    });

    console.log("Registered Succesfully");
  } catch (err) {
    console.log("Register error", err.message);
  }
};

// export const updateUser= async(req,res)=>{
//     try{
//         const {name,email,phoneNo,}=req.body;

// }

export const updateUser = async (req, res) => {
  try {
    const userDetails = req.user;
    const { name, email, address, phoneNo, profilePictureUrl } = req.body;
    console.log("STEP 2===================>", profilePictureUrl);
    const token = req.headers.authorization.split(" ")[1];
    console.log(token);
    const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
    console.log(decodedToken);
    if(profilePictureUrl!==null){
      console.log("FIRST CASE _________________--------------",profilePictureUrl,"------------------------------------",userDetails);
      const match = userDetails;
      if(match?.imageUrl){
          const imageFilename = path.basename(match.imageUrl);
          const imagePath = path.join(process.cwd(),'backend','upload',imageFilename);  
          fs.unlinkSync(imagePath,(error)=>{
            if(error){
              console.log("error in deleting the old profile image", error.message);
              return res.status(500).json({message:"Error in deleting the old profile image",success:false});
            }
            else{
              console.log("Old Image deleted Successfully");
            }
          });
        
      }
      const user = await userModel.findByIdAndUpdate(decodedToken.id, {
        $set: { name, phoneNo, address, profilePictureUrl },
      });
      return res.json({
      success: true,
      user: {
        name,
        email,
        phoneNo,
        address,
        profilePictureUrl,
      },
    });
    }
    else{
      console.log("here ------------------------------------ second case",profilePictureUrl,"&&&&&&&&&&&&&&&&&&&&&",userDetails);
      const user = await userModel.findByIdAndUpdate(decodedToken.id, {
        $set: { name, phoneNo, address},
      });
      return res.json({
      success: true,
      user: {
        name,
        email,
        phoneNo,
        address,
      },
    });
    }
    
  } catch (err) {
    console.log("Update error", err.message);
    return res.status(500).json({ message: "Error updating user", success: false });
  }
};

export const getUser = async (req, res) => {
  try {
    const user = req.user;

    return res.json(user);
  } catch (err) {
    console.log(err.message);
  }
};
