const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, 
  fileFilter: (req, file, cb) => {
    const fileTypes = /jpeg|jpg|png|gif/;
    const extOk = fileTypes.test(path.extname(file.originalname).toLowerCase());
    const mimeOk = fileTypes.test(file.mimetype);
    if (extOk && mimeOk) {
      return cb(null, true);
    }
    return cb(new Error('Seuls les fichiers images (jpeg, jpg, png, gif) sont autorisés !'));
  },
});

module.exports = upload;
