import { Types } from "mongoose";
import { submissionModel } from "../../models/submisson.model.js";
import { ApiError } from "../../utils/ApiError.js";

export const getMeSubmission = async (userId: string) => {
  const submissions = await submissionModel.find({
    userId: new Types.ObjectId(userId),
  });
  return submissions;
};
