import mongoose from "mongoose";

const OrderLeadSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    variantWeight: {
      type: String,
      default: "500g",
    },
    price: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["New", "Contacted", "Completed", "Cancelled"],
      default: "New",
      index: true,
    },
    notes: {
      type: String,
      default: "",
    },
    source: {
      type: String,
      default: "Website Order Request",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.OrderLead || mongoose.model("OrderLead", OrderLeadSchema);
