const mongoose = require('mongoose');

async function connect() {
  const uri = process.env.MONGO_URL;
  if (!uri) {
    throw new Error('MONGO_URL is not set. Add it to backend/.env');
  }
  mongoose.set('strictQuery', false);
  await mongoose.connect(uri, { 
    serverSelectionTimeoutMS: 15000
  });
  console.log('[backend] Connected to MongoDB');
}

module.exports = { connect };