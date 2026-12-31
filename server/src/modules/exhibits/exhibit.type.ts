import { Types } from "mongoose";

export interface CreateExhibit {
  title: string;
  description: string;
  websiteURL: string;
  websiteName: string;
  domain: string;
  moderatorId: Types.ObjectId;
  submissionSource: Types.ObjectId;
  previewImageKey?: string;
  previewImageURL?: string;
  availabilityStatus?: "online" | "offline" | "unknown";
  categories?: Types.ObjectId[];
}

export interface UpdateExhibit {
  title?: string;
  description?: string;
  websiteURL?: string;
  websiteName?: string;
  domain?: string;
  availabilityStatus?: "online" | "offline" | "unknown";
  categories?: Types.ObjectId[];
}
