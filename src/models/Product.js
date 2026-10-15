import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema({
  weight: {
    type: String,
    required: true, // e.g. "250g", "500g", "1kg"
  },
  price: {
    type: Number,
    required: true,
  },
  originalPrice: {
    type: Number,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
  sku: {
    type: String,
  },
});

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide product name"],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, "Please provide slug"],
      unique: true,
      index: true,
    },
    subtitle: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Wild Harvest", "Mono-Floral", "Raw Honeycomb", "Reserve Infusions"],
      default: "Wild Harvest",
    },
    floralSource: {
      type: String,
      required: true, // e.g. "Wild Forest Flora", "White Acacia", "Mustard Bloom"
    },
    harvestRegion: {
      type: String,
      required: true, // e.g. "Himalayan Shivalik Foothills", "Kashmir Highlands"
    },
    harvestSeason: {
      type: String,
      default: "Spring / Autumn",
    },
    purityScore: {
      type: Number,
      default: 99.8,
    },
    nmrTested: {
      type: Boolean,
      default: true,
    },
    moistureLevel: {
      type: String,
      default: "< 18%",
    },
    pollenProfile: {
      type: String,
      default: "High Multi-Floral Pollen Density",
    },
    tastingNotes: {
      type: [String],
      default: [],
    },
    benefits: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      required: true,
    },
    frontImage: {
      type: String,
    },
    backImage: {
      type: String,
    },
    gallery: {
      type: [String],
      default: [],
    },
    fssaiNumber: {
      type: String,
      default: "20826004001854",
    },
    ingredients: {
      type: String,
      default: "100% Pure Raw Honey",
    },
    directions: {
      type: [String],
      default: [],
    },
    storageInfo: {
      type: [String],
      default: [],
    },
    netWeight: {
      type: String,
    },
    variants: [VariantSchema],
    rating: {
      type: Number,
      default: 4.9,
    },
    reviewCount: {
      type: Number,
      default: 42,
    },
    isBestSeller: {
      type: Boolean,
      default: false,
    },
    isNewHarvest: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
