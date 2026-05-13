import { Router } from 'express';
import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';
import { protect } from '../middleware/auth.js';

const router = Router();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) cb(null, true);
    else cb(new Error('Only images and videos are allowed'));
  },
});

// Upload single image
router.post('/image', protect, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, error: 'No file provided' });
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'nexcart', resource_type: 'auto', quality: 'auto', fetch_format: 'auto' },
        (error, result) => error ? reject(error) : resolve(result)
      );
      stream.end(req.file.buffer);
    });
    res.json({ success: true, data: { url: result.secure_url, publicId: result.public_id } });
  } catch (err) { next(err); }
});

// Upload multiple images
router.post('/images', protect, upload.array('images', 10), async (req, res, next) => {
  try {
    const uploads = await Promise.all(req.files.map(file =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'nexcart', quality: 'auto', fetch_format: 'auto' },
          (error, result) => error ? reject(error) : resolve({ url: result.secure_url, publicId: result.public_id })
        );
        stream.end(file.buffer);
      })
    ));
    res.json({ success: true, data: uploads });
  } catch (err) { next(err); }
});

// Delete image
router.delete('/image/:publicId', protect, async (req, res, next) => {
  try {
    await cloudinary.uploader.destroy(req.params.publicId);
    res.json({ success: true, message: 'Image deleted' });
  } catch (err) { next(err); }
});

export default router;
