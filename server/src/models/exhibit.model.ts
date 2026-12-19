import mongoose from "mongoose";
import { Exhibit } from "../types/exhibitSchema.type.js";

export const exhibitSchema = new mongoose.Schema<Exhibit>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minLength: [5, "Title cannot be less than 5 characters"],
      maxLength: [128, "Title cannot exceed more than 128 characters"],
    },
    description: {
      type: String,
      trim: true,
      required: true,
      minLength: [25, "Description cannot be less than 25 characters"],
      maxLength: [600, "Description cannot exceed more than 600 characters"],
    },
    websiteName: {
      type: String,
      trim: true,
      required: true,
      minLength: [5, "Website name cannot be less than 5 characters"],
      maxLength: [128, "Website name cannot exceed more than 128 characters"],
    },
    websiteURL: {
      type: String,
      required: true,
    },
    domain: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["published", "hidden"],
      default: "published",
    },
    availabilityStatus: {
      type: String,
      enum: ["online", "offline", "unknown"],
      default: "unknown",
    },
    upvoteCount: {
      type: Number,
      min: [0, "Votes cannot be less than 0"],
      default: 0,
    },
    previewImageKey: {
      type: String,
    },
    previewImageURL: {
      type: String,
    },
    submissionSource: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Submission",
      required: true,
    },
    moderatorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    categories: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Category",
        },
      ],
      required: true,
      validate: {
        validator: (categories: mongoose.Types.ObjectId[]) =>
          categories.length <= 3,
        message: "An exhibit can only have at most 3 categories",
      },
    },
  },
  { timestamps: true },
);

exhibitSchema.index({ submissionSource: 1 }, { unique: true });

export const exhibitModel = mongoose.model<Exhibit>("Exhibit", exhibitSchema);
