import ImageKit, { toFile } from "@imagekit/nodejs";
import { config } from "../config/env.js";
import { Express } from "express";
import { ApiError } from "../utils/ApiError.js";

const client = new ImageKit({
  privateKey: config.IMAGEKIT_PRIVATE_KEY,
});

export const imageUpload = async (file: Express.Multer.File) => {
  const result = await client.files.upload({
    file: await toFile(file.buffer, file.originalname),
    fileName: file.originalname,
    folder: `/404-archive`,
  });

  if (!result) {
    throw new ApiError(503, "Image upload failed. Try again later.");
  }

  return {
    fileId: result.fileId,
    url: result.url,
    name: result.name,
  };
};
