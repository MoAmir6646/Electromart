const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadsDir = path.join(__dirname, '..', 'uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadPath;
    if (req.route?.path?.includes('product') || req.originalUrl?.includes('product')) {
      uploadPath = path.join(uploadsDir, 'products');
    } else if (req.route?.path?.includes('category') || req.originalUrl?.includes('category')) {
      uploadPath = path.join(uploadsDir, 'categories');
    } else if (req.originalUrl?.includes('profile') || req.originalUrl?.includes('avatar')) {
      uploadPath = path.join(uploadsDir, 'avatars');
    } else {
      uploadPath = path.join(uploadsDir, 'misc');
    }

    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp|svg/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  }
  cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

module.exports = upload;