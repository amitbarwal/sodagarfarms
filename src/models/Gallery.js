import mongoose from "mongoose";

const GallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    category: {
      type: String,
      default: "Company Activity",
      enum: [
        "Seminars",
        "Workshops",
        "Company Activity",
        "Exhibitions & Awards",
        "Field Visits",
      ],
    },
    imageUrl: {
      type: String,
      required: [true, "Please provide an image URL"],
      trim: true,
    },
    date: {
      type: String,
      default: "",
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent re-compilation of model across hot reloads in Next.js
export default mongoose.models.Gallery ||
  mongoose.model("Gallery", GallerySchema);
