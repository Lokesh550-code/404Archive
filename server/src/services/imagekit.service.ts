import ImageKit, { toFile } from "@imagekit/nodejs";
import { config } from "../config/env.js";

const client = new ImageKit({
  privateKey: config.IMAGEKIT_PRIVATE_KEY,
});

export const imageUpload = async (
  file: Express.Multer.File,
  detectedType: string,
  folderName: string,
) => {
  const result = await client.files.upload({
    file: await toFile(file.buffer, file.originalname),
    fileName: `${crypto.randomUUID()}.${detectedType}`,
    folder: `/404-archive/${folderName}`,
  });

  return {
    fileId: result.fileId,
    url: result.url,
    name: result.name,
  };
};

export const deleteImage = async (fileId: string) => {
  await client.files.delete(fileId);
};
