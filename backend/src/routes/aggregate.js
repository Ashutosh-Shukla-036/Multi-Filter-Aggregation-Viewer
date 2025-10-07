const express = require('express');
const Record = require('../models/Record');

const router = express.Router();

const FILTER_KEYS = {
  categoryFilter: 'categoryFilter',
  branchFilter: 'branchFilter',
  supplierFilter: 'supplierFilter',
  articleNo: 'articleNo',
  fabric: 'fabric',
  concept: 'concept',
  printType: 'printType',
};

function buildFilter(query) {
  const filter = {};
  for (const k of Object.keys(FILTER_KEYS)) {
    if (query[k] !== undefined && query[k] !== '') {
      const raw = String(query[k]);
      const vals = raw.split(',').map(s => s.trim()).filter(Boolean);
      if (vals.length === 1) filter[k] = vals[0];
      else filter[k] = { $in: vals };
    }
  }
  return filter;
}

router.get('/', async (req, res) => {
  try {
    const applied = buildFilter(req.query);

    const docsFilter = applied;
    const totalMatched = await Record.countDocuments(docsFilter);

    const allKeys = Object.keys(FILTER_KEYS);
    const selectedKeys = Object.keys(applied);
    const remaining = allKeys.filter(k => !selectedKeys.includes(k));

    const result = {};
    for (const key of remaining) {
      const values = await Record.distinct(key, docsFilter);
      result[key] = values
        .filter(v => v !== undefined && v !== null && String(v).trim() !== '')
        .map(v => String(v))
        .sort((a, b) => a.localeCompare(b));
    }

    res.json({ ok: true, filters: applied, counts: { totalMatched }, result });
  } catch (err) {
    console.error('[aggregate] error:', err);
    res.status(500).json({ ok: false, error: String(err.message || err) });
  }
});

module.exports = router;
