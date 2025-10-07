const express = require('express');
const path = require('path');
const multer = require('multer');
const Record = require('../models/Record');
const { readExcelToObjects, readExcelBufferToObjects } = require('../utils/xlsxMapper');

const router = express.Router();

// Memory storage for small-ish Excel uploads
const upload = multer({ storage: multer.memoryStorage() });

// POST /import
// Body: { filepath?: string, clear?: boolean }
router.post('/', async (req, res) => {
  try {
    const { filepath, clear } = req.body || {};
    const file = filepath || path.resolve(__dirname, '../../data/data-mb.xlsx');

    if (clear) {
      await Record.deleteMany({});
    }

    const items = readExcelToObjects(file);
    if (!items?.length) {
      return res.status(400).json({ ok: false, message: 'No rows parsed from Excel.' });
    }

    // Insert in chunks
    const chunkSize = 1000;
    for (let i = 0; i < items.length; i += chunkSize) {
      const chunk = items.slice(i, i + chunkSize);
      await Record.insertMany(chunk, { ordered: false });
    }

    const total = await Record.countDocuments();
    res.json({ ok: true, inserted: items.length, total });
  } catch (err) {
    console.error('[import] error:', err);
    res.status(500).json({ ok: false, error: String(err.message || err) });
  }
});

// POST /import/upload (multipart/form-data)
// form fields: file (excel), clear (optional: 'true'/'false')
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ ok: false, error: 'No file uploaded. Use form field "file".' });
    }
    const clearRaw = req.body?.clear;
    const clear = String(clearRaw).toLowerCase() === 'true';

    if (clear) {
      await Record.deleteMany({});
    }

    const items = readExcelBufferToObjects(req.file.buffer);
    if (!items?.length) {
      return res.status(400).json({ ok: false, message: 'No rows parsed from uploaded Excel.' });
    }

    const chunkSize = 1000;
    for (let i = 0; i < items.length; i += chunkSize) {
      const chunk = items.slice(i, i + chunkSize);
      await Record.insertMany(chunk, { ordered: false });
    }

    const total = await Record.countDocuments();
    res.json({ ok: true, inserted: items.length, total });
  } catch (err) {
    console.error('[import/upload] error:', err);
    res.status(500).json({ ok: false, error: String(err.message || err) });
  }
});

module.exports = router;
