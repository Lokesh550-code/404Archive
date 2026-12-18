import { fileTypeFromBuffer } from "file-type";
import { ApiError } from "../../utils/ApiError.js";
import { imageUpload } from "../../services/imagekit.service.js";
import { userModel } from "../../models/user.model.js";
export const uploadAvatar = async (file, userId) => {
    const detectedFile = await fileTypeFromBuffer(file.buffer);
    if (!detectedFile) {
        throw new ApiError(400, "Invalid file type");
    }
    const allowedTypes = ["jpeg", "jpg", "png", "webp"];
    if (!allowedTypes.includes(detectedFile?.ext)) {
        throw new ApiError(400, "Invalid file type");
    }
    const uploadedFile = await imageUpload(file, detectedFile.ext, "avatar");
    if (!uploadedFile) {
        throw new ApiError(503, "Image upload failed. Try again later");
    }
    const updatedUser = await userModel.findByIdAndUpdate(userId, {
        $set: { avatarKey: uploadedFile.fileId, avatarURL: uploadedFile.url },
    }, { returnDocument: "after" });
    if (!updatedUser) {
        throw new ApiError(500, "Image upload failed. Try again later");
    }
    return {
        userId: updatedUser._id,
        avatarKey: updatedUser.avatarKey,
        username: updatedUser.username,
        email: updatedUser.email,
        avtarURL: updatedUser.avatarURL,
        role: updatedUser.role,
        accountStatus: updatedUser.accountStatus,
    };
};

export const deleteAvatar = async (userId) => {
    const user = await userModel.findById(userId);
    if (!user) {
        throw new ApiError(400, "Invalid user id");
    }
    if (!user.avatarKey) {
        return user;
    }
    const avatarKey = user.avatarKey;
    user.avatarKey = undefined;
    user.avatarURL = undefined;
    const updatedUser = await user.save();
    if (!updatedUser) {
        throw new ApiError(500, "Avatar deletion failed");
    }
    await deleteAvatar(avatarKey);
    return updatedUser;
};
