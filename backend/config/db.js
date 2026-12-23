const dns = require('dns');
const mongoose = require('mongoose');

// On some Windows setups Node defaults to 127.0.0.1 which refuses SRV queries for MongoDB Atlas.
const currentServers = dns.getServers();
if (currentServers.length === 1 && currentServers[0] === '127.0.0.1') {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri || uri === 'PASTE_YOUR_MONGODB_ATLAS_URI_HERE') {
    throw new Error('MONGODB_URI is not configured in environment variables.');
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
      })
      .then((mongooseInstance) => mongooseInstance);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}

module.exports = connectDB;
