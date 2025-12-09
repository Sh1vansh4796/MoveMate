import mongoose from "mongoose";

const travelSchema = new mongoose.Schema(
  {
    travellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    startAddress: {
      state: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
    },
    endAddress: {
      state: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
    },
    mode: {
      type: String,
      enum: ["Train", "Flight", "Personal Vechile"],
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    travelDetails: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["posted", "alloted", "rejected"],
      default: "posted",
    },
  },
  {
    timestamps: true,
  }
);

const travelModel = mongoose.models.travel||mongoose.model('travel',travelSchema);
export default travelModel;
