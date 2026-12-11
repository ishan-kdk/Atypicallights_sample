import express from "express";
import Photo from "../models/Photo.js";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// PUBLIC: Get all photos
router.get("/", async (req, res) => {
  try {
    const photos = await Photo.find().sort({ createdAt: -1 });

    res.json(photos);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch photos",
    });
  }
});

// PUBLIC: Get a single photo
router.get("/:id", async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);

    if (!photo) {
      return res.status(404).json({
        message: "Photo not found",
      });
    }

    res.json(photo);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch photo",
    });
  }
});

// ADMIN: Add a photo
router.post(
  "/",
  protect,
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, category, location, description, featured } =
        req.body;

      if (!title || !category || !req.file) {
        return res.status(400).json({
          message: "Title, category and image are required",
        });
      }

      const imageUrl = `/uploads/${req.file.filename}`;

      const photo = await Photo.create({
        title,
        category,
        location,
        description,
        featured: featured === "true",
        image: imageUrl,
      });

      res.status(201).json(photo);
    } catch (error) {
      res.status(400).json({
        message: "Failed to create photo",
        error: error.message,
      });
    }
  }
);

// ADMIN: Update a photo
router.put(
  "/:id",
  protect,
  upload.single("image"),
  async (req, res) => {
    try {
      const updates = { ...req.body };

      if (req.file) {
        updates.image = `/uploads/${req.file.filename}`;
      }

      if (typeof updates.featured === "string") {
        updates.featured = updates.featured === "true";
      }

      const photo = await Photo.findByIdAndUpdate(
        req.params.id,
        updates,
        {
          new: true,
          runValidators: true,
        }
      );

      if (!photo) {
        return res.status(404).json({
          message: "Photo not found",
        });
      }

      res.json(photo);
    } catch (error) {
      res.status(400).json({
        message: "Failed to update photo",
        error: error.message,
      });
    }
  }
);

// ADMIN: Delete a photo
router.delete("/:id", protect, async (req, res) => {
  try {
    const photo = await Photo.findByIdAndDelete(req.params.id);

    if (!photo) {
      return res.status(404).json({
        message: "Photo not found",
      });
    }

    res.json({
      message: "Photo deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete photo",
    });
  }
});

export default router;