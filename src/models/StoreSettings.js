import mongoose from "mongoose";

const StoreSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "global_store_settings",
      unique: true,
      index: true,
    },
    farmName: {
      type: String,
      default: "Sodagar Farms",
      trim: true,
    },
    tagline: {
      type: String,
      default: "100% Pure, Natural & Organic Artisanal Bee Honey",
      trim: true,
    },
    phone: {
      type: String,
      default: "+91 98765 43210",
      trim: true,
    },
    email: {
      type: String,
      default: "orders@sodagarfarms.com",
      trim: true,
    },
    address: {
      type: String,
      default: "Shivalik Forest Foothills Apiary Reserve, Post Box #4, Punjab / H.P. Border",
      trim: true,
    },
    enableWhatsAppAlerts: {
      type: Boolean,
      default: true,
    },
    enableFreeShippingNudge: {
      type: Boolean,
      default: true,
    },
    freeShippingMin: {
      type: Number,
      default: 999,
    },
    operatingHours: {
      type: String,
      default: "Mon – Sat: 9:00 AM – 5:00 PM IST",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.StoreSettings ||
  mongoose.model("StoreSettings", StoreSettingsSchema);
