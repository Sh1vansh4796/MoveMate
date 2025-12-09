import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    matchedId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "matched",
      required: true,
    },
    amount: {
      type: String,
      required: true,
    },
    paymentMode: {
      type: String,
      enum: ["online"],
      required: true,
      default: "online",
    },
    status: {
      type: String,
      enum: ["pending", "success", "failed"],
    },
    paymentDate: {
      type: Date,
      default: Date.now(),
      required: true,
    },
    transactionId: {
      type: String,
      required: true,
    },
    paymentGateWay: {
      type: String,
      required: true,
      enum: [
        "razorpay",
        "stripe",
        "paypal",
        "gpay",
        "airtm",
        "paytm",
        "phonePe",
        "bharatPay",
        "slice",
      ],
    },
  },
  { timestamps: true }
);

const paymentModel =
  mongoose.models.payment || mongoose.model("payment", paymentSchema);

export default paymentModel;
