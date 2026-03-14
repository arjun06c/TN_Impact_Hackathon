const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGO_URI;
console.log('Connecting to URI (masked):', uri ? uri.replace(/:([^@]+)@/, ':****@') : 'UNDEFINED');

mongoose.connect(uri, {
  tlsAllowInvalidCertificates: true,
  serverSelectionTimeoutMS: 30000,
})
.then(() => {
  console.log('✅ SUCCESS: Connected to MongoDB Atlas');
  process.exit(0);
})
.catch((err) => {
  console.error('❌ ERROR NAME:', err.name);
  console.error('❌ ERROR MESSAGE:', err.message);
  console.error('❌ ERROR CODE:', err.code);
  if (err.reason) console.error('❌ REASON:', JSON.stringify(err.reason));
  process.exit(1);
});
