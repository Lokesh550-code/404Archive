import mongoose from "mongoose";

export interface Submission {
  title: string;
  description: string;
  userId: mongoose.Types.ObjectId;
  previewImageKey: string | undefined;
  previewImageURL: string | undefined;
  websiteURL: string;
  status: "pending" | "need-changes" | "approved" | "rejected";
  recommendedCategories: mongoose.Types.ObjectId[] | undefined;
  createdAt: Date;
  updatedAt: Date;
}
