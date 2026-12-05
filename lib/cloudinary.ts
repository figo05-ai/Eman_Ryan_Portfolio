import { v2 as cloudinary } from "cloudinary";

export const CLOUDINARY_FOLDER = "eman-ryan-portfolio/uploads";

export const cloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET,
);

if (cloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export function getCloudinary() {
  if (!cloudinaryConfigured) {
    throw new Error("Cloudinary is not configured.");
  }
  return cloudinary;
}
