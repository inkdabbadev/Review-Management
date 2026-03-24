import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Branch",
    required: true,
    index: true,
  },

  author: {
    type: String,
    trim: true,
  },

  rating: {
    type: Number,
    min: 0,
    max: 5,
    required: true,
  },

  content: {
    type: String,
    trim: true,
    default: "",
  },

  timeText: {
    type: String, // "a year ago"
  },

  googleTime: {
    type: Number, // unix timestamp from Google
    index: true,
  },

  severity: {
    type: String,
    enum: ["critical", "negative", "positive"],
    required: true,
  },

  source: {
    type: String,
    enum: ["google", "manual"],
    default: "google",
    index: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

/**
 * Prevent duplicate Google reviews per branch
 */
reviewSchema.index(
  { branch: 1, author: 1, googleTime: 1 },
  { unique: true }
);

export default mongoose.model("Review", reviewSchema);
