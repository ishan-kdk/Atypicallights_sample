import express from "express";
import Settings from "../models/Settings.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: retrieve settings
router.get("/", async (req, res) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({});
    }

    res.json(settings);
  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve settings",
    });
  }
});

// Admin: update settings
router.put("/", protect, async (req, res) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create(req.body);
    } else {
      settings = await Settings.findByIdAndUpdate(
        settings._id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );
    }

    res.json(settings);
  } catch (error) {
    res.status(500).json({
      message: "Unable to update settings",
      error: error.message,
    });
  }
});

export default router;