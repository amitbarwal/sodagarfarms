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
    email: {
      type: String,
      trim: true,
      default: "",
    },
    type: {
      type: String,
      enum: ["order", "enquiry"],
      default: "order",
      index: true,
    },
    subject: {
      type: String,
      default: "Order Inquiry",
      trim: true,
    },
    message: {
      type: String,
      default: "",
    },
    productName: {
      type: String,
      default: "General Honey Inquiry",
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
      enum: ["New", "Contacted", "Completed", "Cancelled", "Closed"],
      default: "New",
      index: true,
    },
    closeReason: {
      type: String,
      default: "",
      trim: true,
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
