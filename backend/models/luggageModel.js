import mongoose from "mongoose";

const luggageSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId, // ❌ Fix: `type` should be `Types`, not `type`
      ref: "user",
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    weight: {
      type: String,
      required: true,
    },
    value: {
      type: String,
      required: true,
    },
    pickUpAddress: {
      city: {
        type: String,
        required: true,
      },
      state: {
        type: String,
        required: true,
      },
      pincode: {
        type: String,
        required: true,
      },
    },
    dropAddress: {
      city: {
        type: String,
        required: true,
      },
      state: {
        type: String,
        required: true,
      },
      pincode: {
        type: String,
        required: true,
      },
    },
    imageUrl: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["posted", "matched", "delivered"],
      default: "posted", // ✅ Optional: set a sensible default
    },
  },
  {
    timestamps: true, // ✅ Automatically manages createdAt and updatedAt
  }
);

// ✅ Create model if not already present (important in Next.js or serverless)
const luggageModel =
  mongoose.models.luggage || mongoose.model("luggage", luggageSchema);
export default luggageModel;
