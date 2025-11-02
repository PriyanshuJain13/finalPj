const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const Artwork = require("../models/Artwork");
const Purchase = require("../models/Purchase");
const auth = require("../middleware/auth");
const {
  sendPurchaseConfirmationEmail,
  sendArtworkSoldNotification,
} = require("../services/emailService");

router.post(
  "/",
  auth,
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("price").isNumeric().withMessage("Valid price is required"),
    body("image").notEmpty().withMessage("Image is required"),
  ],
  async (req, res) => {
    try {
      if (req.user.role !== "artist") {
        return res
          .status(403)
          .json({ message: "Access denied. Artists only." });
      }

      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { title, description, price, image, medium, style } = req.body;

      const artwork = new Artwork({
        title,
        description,
        price,
        image,
        medium: medium || "",
        style: style || "",
        artist: req.user._id,
        artistName: req.user.name,
      });

      await artwork.save();

      res
        .status(201)
        .json({ message: "Artwork uploaded successfully", artwork });
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }
);

router.get("/search", async (req, res) => {
  try {
    const { q, medium, style, price_min, price_max } = req.query;

    let query = { status: "available" };

    if (q) {
      query.$or = [
        { title: { $regex: q, $options: "i" } },
        { artistName: { $regex: q, $options: "i" } },
        { style: { $regex: q, $options: "i" } },
      ];
    }

    if (medium) {
      query.medium = { $regex: medium, $options: "i" };
    }

    if (style) {
      query.style = { $regex: style, $options: "i" };
    }

    if (price_min || price_max) {
      query.price = {};
      if (price_min) query.price.$gte = Number(price_min);
      if (price_max) query.price.$lte = Number(price_max);
    }

    const artworks = await Artwork.find(query).populate("artist", "name email");

    res.json({ artworks });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id).populate(
      "artist",
      "name email bio"
    );

    if (!artwork) {
      return res.status(404).json({ message: "Artwork not found" });
    }

    res.json({ artwork });
  } catch (error) {
    console.error("Get artwork error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);

    if (!artwork) {
      return res.status(404).json({ message: "Artwork not found" });
    }

    if (artwork.artist.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to edit this artwork" });
    }

    const { title, description, price, medium, style } = req.body;

    if (title) artwork.title = title;
    if (description) artwork.description = description;
    if (price) artwork.price = price;
    if (medium) artwork.medium = medium;
    if (style) artwork.style = style;

    await artwork.save();

    res.json({ message: "Artwork updated successfully", artwork });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);

    if (!artwork) {
      return res.status(404).json({ message: "Artwork not found" });
    }

    if (artwork.artist.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this artwork" });
    }

    await Artwork.findByIdAndDelete(req.params.id);

    res.json({ message: "Artwork deleted successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.post(
  "/:artworkId/purchase",
  auth,
  [
    body("shipping_address")
      .notEmpty()
      .withMessage("Shipping address is required"),
    body("payment_method").notEmpty().withMessage("Payment method is required"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const artwork = await Artwork.findById(req.params.artworkId);

      if (!artwork) {
        return res.status(404).json({ message: "Artwork not found" });
      }

      if (artwork.status === "sold") {
        return res.status(400).json({ message: "Artwork is already sold" });
      }

      const { shipping_address, payment_method } = req.body;

      const purchase = new Purchase({
        artwork: artwork._id,
        buyer: req.user._id,
        shipping_address,
        payment_method,
      });

      await purchase.save();

      artwork.status = "sold";
      await artwork.save();

      const populatedArtwork = await Artwork.findById(artwork._id).populate(
        "artist",
        "name email"
      );
      const buyer = req.user;

      await sendPurchaseConfirmationEmail(
        buyer.email,
        buyer.name,
        artwork.title,
        artwork.price,
        "Your order is being processed. Tracking number will be sent via email."
      );

      if (
        populatedArtwork.artist &&
        typeof populatedArtwork.artist === "object"
      ) {
        await sendArtworkSoldNotification(
          populatedArtwork.artist.email,
          populatedArtwork.artist.name,
          artwork.title,
          artwork.price,
          buyer.name
        );
      }

      res.status(201).json({
        message: "Artwork purchased successfully",
        purchase,
        tracking_info:
          "Your order is being processed. Tracking number will be sent via email.",
      });
    } catch (error) {
      console.error("Purchase error:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }
);

module.exports = router;
