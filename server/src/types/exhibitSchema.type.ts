import mongoose from "mongoose";

export interface Exhibit {
  title: string;
  description: string;
  websiteName: string;
  websiteURL: string;
  domain: string;
  previewImageKey?: string;
  previewImageURL?: string;
  status: "published" | "hidden";
  availabilityStatus: "online" | "offline" | "unknown";
  submissionSource: mongoose.Types.ObjectId;
  moderatorId: mongoose.Types.ObjectId;
  upvoteCount: number;
  categories: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}
