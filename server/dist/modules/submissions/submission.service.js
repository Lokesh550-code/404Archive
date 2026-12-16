import { Types } from "mongoose";
import { submissionModel } from "../../models/submisson.model.js";
export const getMeSubmission = async (userId) => {
    const submissions = await submissionModel.find({
        userId: new Types.ObjectId(userId),
    });
    return submissions;
};
