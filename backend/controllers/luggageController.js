import luggageModel from "../models/luggageModel.js";
import path from "path";
import fs from "fs";
export const createLuggage = async (req, res) => {
  try {
    const senderId = req.user?._id;
    console.log("sender --->", senderId);
    const {
      description,
      weight,
      value,
      pickUpAddress,
      dropAddress,
      imageUrl,
      status,
    } = req.body;
    console.log("image -> ", imageUrl);
    const luggage = await luggageModel.create({
      senderId,
      description,
      weight,
      value,
      pickUpAddress,
      dropAddress,
      imageUrl,
      status,
    });

    res.status(200).json({ success: true, luggage });
    console.log("LUGGAGE CREATED SUCCESSFULLY");
    return;
  } catch (error) {
    console.log(error);
    res.status(501).json({
      success: false,
      message: "Something went wrong while creating luggage",
    });
  }
};

export const updateLuggage = async (req, res) => {
  try {
    const userId = req.user._id;
    const {
      senderId,
      description,
      weight,
      value,
      pickUpAddress,
      dropAddress,
      imageUrl,
    } = req.body;
    if (userId != senderId) {
      console.log("object", userId, senderId);
      return res
        .status(401)
        .json({ message: "Not Authorized to Update", success: false });
    }
    console.log(req.params, "lslssll");
    const { id } = req.params;

    let updatedLuggage;
    if (imageUrl) {
      const luggage = await luggageModel.findOne({ _id: id });
      const oldImageUrl = luggage.imageUrl;
      console.log(
        oldImageUrl,
        "----------------------------------------....,,,,,<SSSSJS?????"
      );

      updatedLuggage = await luggageModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            description,
            weight,
            value,
            pickUpAddress,
            dropAddress,
            imageUrl,
          },
        },
        { new: true }
      );
      const imageFileName = path.basename(oldImageUrl);
      const imagePath = path.join(process.cwd(), "uploads", imageFileName);
      fs.unlinkSync(imagePath);
      console.log("OLD IMAGE DELETED ");
    } else {
      updatedLuggage = await luggageModel.findByIdAndUpdate(
        { _id: id },
        {
          $set: {
            description,
            weight,
            value,
            pickUpAddress,
            dropAddress,
          },
        },
        { new: true }
      );
    }
    console.log("response", updatedLuggage);
    res.status(200).json({
      message: "Luggage Details Updated Successfully",
      success: true,
      updatedLuggage,
    });
  } catch (error) {
    console.log("error-->", error.message);
    res.json({ message: error.message, success: false });
  }
};

export const getLuggage = async (req, res) => {
  console.log("get all Luggage request called ");
  try {
    const luggages = await luggageModel.find().populate("senderId", "name _id");

    return res.status(200).json({
      message: "Luggages Fetched Successfully",
      data: luggages,
      succes: true,
    });
  } catch (error) {
    console.error("Error fetching luggages:", error.message);
    return res
      .status(500)
      .json({ message: "Internal server error", success: false });
  }
};

export const deleteLuggage = async (req, res) => {
  console.log(
    "delete req called-------------------------------------------------------",
    req.params.id
  );
  try {
    const userId = req.user._id;
    const luggageId = req.params.id;
    console.log("delete Luggage request called ", luggageId);
    const match = await luggageModel.findOne({ _id: luggageId });
    console.log("match", match);
    if (!match) {
      console.log("object");
      return res
        .status(404)
        .json({ message: "Luggage not found", success: false });
    }
    if (match.senderId.toString() !== userId.toString()) {
      return res.status(403).json({
        message: "You are not authorized to delete this luggage",
        success: false,
      });
    }
    if (match.imageUrl) {
      const imageFilename = path.basename(match.imageUrl); // "xyz.png";
      const imagePath = path.join(process.cwd(), "uploads", imageFilename);
      
       try{
        await fs.unlink(imagePath,()=>{
        });
       }catch(error){
        console.log("❌Error deleting image:", error.message);
       }
    }
    const deletedLuggage = await luggageModel.findByIdAndDelete(luggageId);
    console.log("deletedLuggage successfully ", deletedLuggage);
    res.status(200).json({
      message: "Luggage Deleted Successfully",
      success: true,
      deletedLuggage,
    });
  } catch (error) {
    console.log("error occured in delete Luggage", error.message);
    res.status(500).json({ message: "Internal Server Error", success: false });
  }
};

export const getMyLuggage = async (req, res) => {
  try {
    const userId = req.user._id;
    const myLuggages = await luggageModel
      .find({ senderId: userId })
      .populate("senderId", "name _id");
    console.log("luggages", myLuggages);
    return res.status(200).json({
      message: "Luggages fFetched Successfully",
      data: myLuggages,
      success: true,
    });
  } catch (error) {
    console.error("Error fetching my luggages:", error.message);
    return res
      .status(500)
      .json({ message: "Internal server error", success: false });
  }
};
