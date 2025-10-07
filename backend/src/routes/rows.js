const express = require('express');
const Record = require('../models/Record');

const router = express.Router();

// GET /rows?limit=100&skip=0
router.get('/', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit || '100', 10), 1000);
    const skip = parseInt(req.query.skip || '0', 10);

    const fields = {
      categoryShortName: 1,
      branchAlias: 1,
      supplierAlias: 1,
      supplierName: 1,
      articleNo: 1,
      netSlsQty: 1,
      netAmount: 1,
      netSlsCostValue: 1,
      _id: 0,
    };

    const rows = await Record.find({}, fields).sort({ categoryShortName: 1, branchAlias: 1 }).skip(skip).limit(limit).lean();
    res.json({ ok: true, count: rows.length, rows });
  } catch (err) {
    console.error('[rows] error:', err);
    res.status(500).json({ ok: false, error: String(err.message || err) });
  }
});

module.exports = router;
