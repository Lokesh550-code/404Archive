import mongoose, { Mongoose } from "mongoose";
import { Submission } from "../types/submisson.type.js";

const submissionSchema = new mongoose.Schema<Submission>(
  {
    title: {
      type: String,
      trim: true,
      required: true,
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
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userModel",
    },
    previewImageKey: {
      type: String,
    },
    previewImageURL: {
      type: String,
    },
    websiteURL: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ["pending", "need-changes", "approved", "rejected"],
      default: "pending",
    },
    recommendedCategories: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      validate: {
        validator: (categories: mongoose.Types.ObjectId[]) =>
          categories.length <= 3,
        message: "An exhibit can only have at most 3 categories",
      },
    },
  },
  {
    timestamps: true,
  },
);

submissionSchema.index({ userId: 1 });

export const submissionModel = mongoose.model<Submission>(
  "Submission",
  submissionSchema,
);
