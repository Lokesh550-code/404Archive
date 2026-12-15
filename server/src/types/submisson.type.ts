import mongoose from "mongoose";

export interface Submission {
  title: string;
  descrption: string;
  userId: mongoose.Schema.Types.ObjectId;
  previewImageKey: string | undefined;
  previewImageURL: string | undefined;
  websiteURL: string;
  status: "pending" | "need-changes" | "approved" | "rejected";
  recommendedCategory: string[];
  createdAt: Date;
  updatedAt: Date;
}
