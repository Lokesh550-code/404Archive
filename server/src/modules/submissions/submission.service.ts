import { Types } from "mongoose";
import { fileTypeFromBuffer } from "file-type";
import { submissionModel } from "../../models/submisson.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { CreateSubmissionType } from "./submission.type.js";
import { imageUpload } from "../../services/imagekit.service.js";
import { normalizeURL } from "../../services/URLNormalization.service.js";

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

export const createSubmision = async (
  data: CreateSubmissionType,
  userId: string,
  file?: Express.Multer.File,
) => {

  data.websiteURL = normalizeURL(data.websiteURL);

  const obj: CreateSubmissionType = { ...data, userId: userId };

  if (file) {
    const detectedFile = await fileTypeFromBuffer(file.buffer);

    if (!detectedFile) {
      throw new ApiError(400, "Invalid file type");
    }
    const allowedTypes = ["jpeg", "jpg", "png", "webp"];

    if (!allowedTypes.includes(detectedFile?.ext)) {
      throw new ApiError(400, "Invalid file type");
    }

    const uploadedFile = await imageUpload(file, detectedFile.ext, "preview");

    if (!uploadedFile) {
      throw new ApiError(503, "Image upload failed. Try again later");
    }

    obj.previewImageURL = uploadedFile.url;
    obj.previewImageKey = uploadedFile.fileId;
  }

  const submission = submissionModel.create(obj);

  return submission;
};
