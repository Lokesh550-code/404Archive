import { Types } from "mongoose";
import { submissionModel } from "../../models/submisson.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";

export const getMeSubmission = async (userId: string) => {
  const submissions = await submissionModel.find({
    userId: new Types.ObjectId(userId),
  });
  return submissions;
};

export const getSubmission = async (submissionId: string) => {
  const submission = await submissionModel.findById(
    new Types.ObjectId(submissionId),
  );

  if (!submission) {
    throw new ApiError(404, "Submission not found");
  }

  return submission;
};
