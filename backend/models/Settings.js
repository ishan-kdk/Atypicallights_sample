import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    websiteName: {
      type: String,
      default: "Atypical Lights",
    },

    heroTitle: {
      type: String,
      default: "Finding beauty in the unexpected.",
    },

    heroDescription: {
      type: String,
      default: "Capturing the world one frame at a time.",
    },

    aboutTitle: {
      type: String,
      default: "Behind the lens",
    },

    aboutDescription: {
      type: String,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      default: "",
    },

    instagram: {
      type: String,
      default: "",
    },

    facebook: {
      type: String,
      default: "",
    },

    youtube: {
      type: String,
      default: "",
    },

    seoTitle: {
      type: String,
      default: "Atypical Lights Photography",
    },

    seoDescription: {
      type: String,
      default: "Photography portfolio of Atypical Lights.",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Settings", settingsSchema);