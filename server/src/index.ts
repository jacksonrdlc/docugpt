import dotenv from 'dotenv';

// Load environment variables FIRST before any other imports
dotenv.config();

import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import contractRoutes from './routes/contract';
import approvedClausesRoutes from './routes/approvedClauses';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Create necessary directories
const uploadsDir = path.join(__dirname, '../uploads');
const approvedDir = path.join(__dirname, '../approved');
const generatedDir = path.join(__dirname, '../generated');

[uploadsDir, approvedDir, generatedDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Routes
app.use('/api/contract', contractRoutes);
app.use('/api/approved', approvedClausesRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'DocuGPT API is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
