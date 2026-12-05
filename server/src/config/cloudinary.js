import { v2 as cloudinary } from 'cloudinary';

/**
 * Configure Cloudinary client when environment variables are present
 */
const isCloudinaryConfigured = () =>
  Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );

const ensureCloudinaryConfigured = () => {
  if (!isCloudinaryConfigured()) return false;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  return true;
};

ensureCloudinaryConfigured();

/**
 * Upload an image buffer (from Multer memoryStorage) to Cloudinary.
 * Falls back to a base64 Data URI when Cloudinary keys are not configured in local dev.
 *
 * @param {Buffer} fileBuffer - Raw image buffer
 * @param {string} mimetype - MIME type (e.g. image/jpeg)
 * @param {string} folder - Destination Cloudinary folder
 * @returns {Promise<{url: string, publicId: string | null}>}
 */
export const uploadImageBuffer = (fileBuffer, mimetype = 'image/jpeg', folder = 'lankacraft') => {
  if (!ensureCloudinaryConfigured()) {
    const base64 = fileBuffer.toString('base64');
    return Promise.resolve({
      url: `data:${mimetype};base64,${base64}`,
      publicId: null,
    });
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error);
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(fileBuffer);
  });
};

/**
 * Delete an image from Cloudinary by public ID
 */
export const deleteCloudinaryImage = async (publicId) => {
  if (!publicId || !ensureCloudinaryConfigured()) return null;
  return cloudinary.uploader.destroy(publicId);
};

export default cloudinary;
