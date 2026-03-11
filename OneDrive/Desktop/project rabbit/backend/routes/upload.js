const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const csv = require('csv-parser');
const mongoose = require('mongoose');
const { generateSummary } = require('../utils/ai');
const { sendEmail } = require('../utils/email');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  }
});

const upload = multer({ storage });

/**
 * @swagger
 * /api/upload:
 *   post:
 *     summary: Upload sales data and generate AI summary
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Summary generated and emailed
 *       400:
 *         description: Bad request
 */
const { body, validationResult } = require('express-validator');
const Upload = require('../models/upload');

router.post(
  '/upload',
  upload.single('file'),
  body('email').isEmail().withMessage('valid email required'),
  async (req, res) => {
    console.log('upload endpoint hit');
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('validation errors', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const email = req.body.email;
      if (!req.file) {
        console.log('no file attached');
        return res.status(400).json({ error: 'file is required' });
      }
      // parse CSV
      const records = [];
      const filePath = req.file.path;
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => records.push(data))
        .on('end', async () => {
          console.log('records parsed', records.length);
          const summary = await generateSummary(records);
          await sendEmail(email, 'Sales Summary', summary);
          // save record in DB if connected
          if (Upload) {
            await Upload.create({
              email,
              filename: req.file.filename,
              summary,
            });
          }
          res.json({ success: true, summary });
        });
    } catch (err) {
      console.error('upload handler error', err);
      res.status(500).json({ error: 'internal error' });
    }
  }
);


/**
 * @swagger
 * /api/uploads:
 *   get:
 *     summary: Retrieve past uploads
 *     responses:
 *       200:
 *         description: List of uploads
 */
router.get('/uploads', async (req, res) => {
  try {
    if (!mongoose || !Upload) return res.json({ uploads: [] });
    const uploads = await Upload.find().sort({ createdAt: -1 }).limit(20);
    res.json({ uploads });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal error' });
  }
});

module.exports = router;
