import { Types } from "mongoose";
import { submissionModel } from "../../models/submisson.model.js";
import { CreateExhibit, UpdateExhibit } from "./exhibit.type.js";
import { ApiError } from "../../utils/ApiError.js";
import {
  getDomain,
  normalizeURL,
} from "../../services/URLNormalization.service.js";
import { exhibitModel } from "../../models/exhibit.model.js";
import { categoryModel } from "../../models/category.model.js";

export const createExhibit = async (
  moderatorId: string | Types.ObjectId,
  submissionId: string | Types.ObjectId,
  name: string,
  categories?: Types.ObjectId[],
) => {
  // data is temporary, later it will be replaced by background worker and categories provided by the moderator or admin
  moderatorId = new Types.ObjectId(moderatorId);
  submissionId = new Types.ObjectId(submissionId);

  const submission = await submissionModel.findById(submissionId);

  if (!submission) {
    throw new ApiError(400, "Invalid submission id");
  }

  if (submission.status !== "approved") {
    throw new ApiError(
      403,
      "Cannot create exhibit if the submission is not approved",
    );
  }

  const obj: CreateExhibit = {
    moderatorId,
    submissionSource: submissionId,
    title: submission.title,
    description: submission.description,
    websiteURL: submission.websiteURL,
    websiteName: name,
    domain: getDomain(submission.websiteURL),
  };

  if (submission.previewImageKey && submission.previewImageURL) {
    obj.previewImageKey = submission.previewImageKey;
    obj.previewImageURL = submission.previewImageURL;
  }

  if (categories) {
    obj.categories = categories;
  } else if (submission.recommendedCategories) {
    obj.categories = submission.recommendedCategories;
  }

  const exhibit = await exhibitModel.create({ ...obj });

  return exhibit;
};

// TODO: Write a background worker, to monitor availibility

export const deleteExhibit = async (exhibitId: string | Types.ObjectId) => {
  exhibitId = new Types.ObjectId(exhibitId);

  const deletedExhibit = await exhibitModel.findByIdAndDelete(exhibitId);

  if (!deletedExhibit) {
    throw new ApiError(404, "Exhibit not found");
  }

  return deletedExhibit;
};

export const updateExhibitStatus = async (
  exhibitId: string | Types.ObjectId,
  status: "published" | "hidden",
) => {
  exhibitId = new Types.ObjectId(exhibitId);
  const updatedExhibit = await exhibitModel.findByIdAndUpdate(
    exhibitId,
    {
      $set: { status: status },
    },
    { new: true, runValidators: true },
  );

  if (!updatedExhibit) {
    throw new ApiError(404, "Exhibit not found");
  }

  return updatedExhibit;
};

export const updateExhibit = async (
  data: UpdateExhibit,
  exhibitId: string | Types.ObjectId,
) => {
  exhibitId = new Types.ObjectId(exhibitId);

  if (data.websiteURL) {
    data.domain = getDomain(data.websiteURL);
    data.websiteURL = normalizeURL(data.websiteURL);
  }

  if (data.categories) {
    const categories = await categoryModel.find({
      _id: {
        $in: [...data.categories],
      },
      isActive: true,
    });

    if (categories.length !== data.categories.length) {
      throw new ApiError(400, "Invalid category ids");
    }
  }

  const updatedExhibit = await exhibitModel.findByIdAndUpdate(
    exhibitId,
    {
      $set: data,
    },
    { returnDocument: "after", runValidators: true },
  );

  if (!updatedExhibit) {
    throw new ApiError(404, "Exhibit not found");
  }

  return updatedExhibit;
};
