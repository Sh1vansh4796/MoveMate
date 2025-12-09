import fs, { fstat } from "fs";

import travelModel from "../models/travelModel.js";
import path from "path";
import { unlink } from "fs/promises";
export const createTravel = async (req, res) => {
  console.log("travel post request called", req.body);
  try {
    const travellerId = req.user?._id;
    const {
      startAddress,
      endAddress,
      startDate,
      endDate,
      mode,
      travelDetails,
      imageUrl,
    } = req.body;
    console.log(req.body, "req body here<");
    const travel = await travelModel.create({
      travellerId,
      startAddress,
      endAddress,
      startDate,
      endDate,
      mode,
      travelDetails,
      imageUrl,
    });
    console.log("hello bro i am travel post request");
    if (travel) {
      console.log(
        "-------------------------------TRAVEL POSTED SUCCESSFULLY-----------------------"
      );
      res.status(200).json({ success: true, travel });
    } else {
      res
        .status(400)
        .json({ success: false, message: "Failed to create travel" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const getMyTravel = async (req, res) => {
  console.log("Get my travel request called");

  try {
    const userId = req.user._id;
    const travel = await travelModel
      .find({ travellerId: userId })
      .populate("travellerId", "name _id email");
    if (!travel) {
      res.status(404).json({ success: false, message: "No travel found" });
    } else {
      console.log("done");
      res.status(200).json({ success: true, travel });
    }
  } catch (error) {
    console.log("error---------> ", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTravel = async (req, res) => {
  console.log("update Travel request called");
  try {
    const travelId = req.params.id;
    const travellerId = req.user._id;
    const {
      startAddress,
      endAddress,
      startDate,
      endDate,
      travelDetails,
      imageUrl,
    } = req.body;

    if (imageUrl) {
      const travel = await travelModel.findById(travelId);
      let updatedTravel;
      if (travel?.imageUrl) {
        const imageFilename = path.basename(travel.imageUrl);
        const imagePath = path.join(process.cwd(), "uploads", imageFilename);
        fs.unlinkSync(imagePath);

        updatedTravel = await travelModel.findByIdAndUpdate(travelId, {
          $set: {
            startAddress,
            endAddress,
            startDate,
            endDate,
            travelDetails,
            imageUrl,
          },
        });
      } else {
        updatedTravel = await travelModel.findByIdAndUpdate(travelId, {
          $set: {
            startAddress,
            endAddress,
            startDate,
            endDate,
            travelDetails,
            imageUrl,
          },
        });
      }

      return res.status(200).json({
        message: "Travel Data Updated Successfully",
        success: true,
        updatedTravel,
      });
    } else {
      const updatedTravel = await travelModel.findByIdAndUpdate(travelId, {
        $set: {
          startAddress,
          endAddress,
          startDate,
          endDate,
          travelDetails,
        },
      });
      return res.status(200).json({
        message: "Travel Data Updated Successfully",
        success: true,
        updatedTravel,
      });
    }
  } catch (error) {
    console.log("Update error", error.message);
    return res
      .status(500)
      .json({ message: "Error in updating travel data", success: false });
  }
};

export const deleteTravel = async (req, res) => {
  try {
    const travelId = req.params.id;
    const travel = await travelModel.findById(travelId);
    const userId = req.user._id;
    if (userId.toString() !== travel?.travellerId.toString()) {
      console.log(travel.travellerId);
      console.log(userId);
      return res
        .status(401)
        .json({ success: false, message: "UNAUTHORIZED   DELETION" });
    } else {
      const imageUrl = travel.imageUrl;
      if (imageUrl) {
        const imageFileName = path.basename(imageUrl);
        const imagePath = path.join(process.cwd(), "uploads", imageFileName);
        try {
          await fs.unlink(imagePath,()=>{
            console.log("Image deleted successfully");
          });
          console.log("✅OLD IMAGE DELETED", imageFileName);
        } catch (err) {
          console.log("❌ Error deleting Old", err.message

            
          );
        }
      }
      const deletedItem = await travelModel.findByIdAndDelete(travel._id);

      if (deletedItem) {
        return res
          .status(202)
          .json({ success: true, message: "Deletion Accepted" });
      }
    }
  } catch (error) {
    console.log(
      "Delete error=-----------------------------------------",
      error.message
    );
    return res
      .status(500)
      .json({ message: "Error in deleting travel data", success: false });
  }
};
