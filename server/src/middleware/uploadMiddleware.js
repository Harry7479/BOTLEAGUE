const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

// File Filter
const fileFilter = (req, file, cb) => {
  const filetypes = /jpeg|jpg|png|gif|webp/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Images only (jpeg, jpg, png, gif, webp)'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: fileFilter,
});

// Helper function to upload local file to Cloudinary or fall back to local URL
const uploadToCloudinary = async (filePath) => {
  try {
    if (isCloudinaryConfigured) {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: 'botleague',
      });
      // Delete local file after successful Cloudinary upload
      try {
        fs.unlinkSync(filePath);
      } catch (err) {
        console.error('Error deleting local temp file:', err);
      }
      return result.secure_url;
    } else {
      // Return local server URL path (e.g. /uploads/filename.png)
      const filename = path.basename(filePath);
      return `/uploads/${filename}`;
    }
  } catch (error) {
    console.error('Cloudinary upload failed, falling back to local file URL:', error);
    const filename = path.basename(filePath);
    return `/uploads/${filename}`;
  }
};

module.exports = {
  upload,
  uploadToCloudinary,
};
