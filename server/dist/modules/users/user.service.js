import { userModel } from "../../models/user.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { fileTypeFromBuffer } from "file-type";
import { deleteImage, imageUpload } from "../../services/imagekit.service.js";
export const getMe = async (userId) => {
    const user = await userModel.findById(userId);
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return {
        userId: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
    };
};
export const deleteMe = async (userId) => {
    const user = await userModel.findByIdAndDelete(userId);
    if (!user) {
        throw new ApiError(500, "Account deletion failed");
    }
    return {
        userId: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
    };
};
export const updateMe = async (userId, file, username) => {
    const obj = {};
    let avatarKey;
    if (username !== undefined) {
        const trimmedUsername = username.trim();
        if (!trimmedUsername) {
            throw new ApiError(400, "Username cannot be empty");
        }
        obj.username = trimmedUsername;
    }
    if (file) {
        const user = await userModel.findById(userId);
        if (!user) {
            throw new ApiError(404, "User not found");
        }
        avatarKey = user?.avatarKey;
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
        obj.avatarURL = uploadedFile.url;
        obj.avatarKey = uploadedFile.fileId;
    }
    const updatedUser = await userModel.findByIdAndUpdate(userId, { $set: obj }, { returnDocument: "after" });
    if (!updatedUser) {
        throw new ApiError(500, "Profile updation failed. Try again later");
    }
    if (avatarKey) {
        await deleteImage(avatarKey);
    }
    return {
        userId: updatedUser._id,
        avatarKey: updatedUser.avatarKey,
        username: updatedUser.username,
        email: updatedUser.email,
        avatarURL: updatedUser.avatarURL,
        role: updatedUser.role,
        accountStatus: updatedUser.accountStatus,
    };
};
