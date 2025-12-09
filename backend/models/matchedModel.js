import mongoose from "mongoose";

const matchedSchema = new mongoose.Schema(
  {
    luggageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "luggage",
      required: true,
    },
    travelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "travel",
      required: true,
    },
    status: {
      type: String,
      enum: ["ongoing", "done"],
      default: "ongoing",
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "payment",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);
const matchedModel =
  mongoose.models.matched || mongoose.model("matched", matchedSchema);
export default matchedModel;
