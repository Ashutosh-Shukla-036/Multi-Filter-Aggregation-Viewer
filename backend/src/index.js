require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

const importRouter = require('./routes/import');
const aggregateRouter = require('./routes/aggregate');
const rowsRouter = require('./routes/rows');

const app = express();
app.use(cors());
app.use(express.json({ limit: '100mb' }));

// Routes
app.use('/import', importRouter);
app.use('/aggregate', aggregateRouter);
app.use('/rows', rowsRouter);

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await db.connect();
    app.listen(PORT, () => {
      console.log(`[backend] Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[backend] Failed to start:', err);
    process.exit(1);
  }
})();
