import { Types } from "mongoose";
import { fileTypeFromBuffer } from "file-type";
import { submissionModel } from "../../models/submisson.model.js";
import { ApiError } from "../../utils/ApiError.js";
import {
  CreateSubmissionType,
  UpdateSubmissionType,
} from "./submission.type.js";
import { deleteImage, imageUpload } from "../../services/imagekit.service.js";
import { normalizeURL } from "../../services/URLNormalization.service.js";
import { Submission } from "../../types/submisson.type.js";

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

  const [docs, total] = await submissionModel.findAndCount(
    {
      userId: userId,
      status: "pending",
    },
    null,
    { sort: { createdAt: -1 }, limit: 5 },
  );

  if (total >= 5) {
    throw new ApiError(403, "Cannot submit more than 5 submissions at a time");
  }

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

export const deleteSubmission = async (
  submissionId: string | Types.ObjectId,
  userId: string | Types.ObjectId,
) => {
  userId = new Types.ObjectId(userId);
  submissionId = new Types.ObjectId(submissionId);

  const deletedSubmission = await submissionModel.findOneAndDelete(
    {
      _id: submissionId,
      userId: userId,
    },
    { returnDocument: "after" },
  );

  if (!deletedSubmission) {
    throw new ApiError(404, "Submission not found");
  }

  if (deletedSubmission.previewImageKey) {
    await deleteImage(deletedSubmission.previewImageKey);
  }

  return deletedSubmission;
};

export const updateSubmission = async (
  data: UpdateSubmissionType,
  userId: string,
  submissionId: string,
  file?: Express.Multer.File,
) => {
  const submission = await submissionModel.findOne({
    _id: submissionId,
    userId: userId,
  });

  if (!submission) {
    throw new ApiError(404, "Submission not found");
  }

  if (submission.status !== "need-changes") {
    throw new ApiError(
      403,
      "Cannot change submission if not allowed by moderators",
    );
  }

  if (data.title) {
    submission.title = data.title;
  }

  if (data.description) {
    submission.description = data.description;
  }

  const previewImageKey = submission.previewImageKey;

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

    submission.previewImageURL = uploadedFile.url;
    submission.previewImageKey = uploadedFile.fileId;
  }

  const updatedSubmission = await submission.save();

  if (typeof previewImageKey === "string") {
    await deleteImage(previewImageKey);
  }

  return updatedSubmission;
};
