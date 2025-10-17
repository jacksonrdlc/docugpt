import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { extractTextFromPDF } from '../services/pdfService';

export const uploadApprovedClause = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const clauseId = path.parse(req.file.filename).name.split('-')[0];

    res.json({
      success: true,
      clauseId,
      filename: req.file.originalname,
      message: 'Approved clause document uploaded successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload approved clause' });
  }
};

export const listApprovedClauses = async (req: Request, res: Response) => {
  try {
    const approvedDir = path.join(__dirname, '../../approved');

    if (!fs.existsSync(approvedDir)) {
      return res.json({ clauses: [] });
    }

    const files = fs.readdirSync(approvedDir);

    const clauses = files.map(file => {
      const stats = fs.statSync(path.join(approvedDir, file));
      const id = path.parse(file).name.split('-')[0];
      const originalName = file.split('-').slice(1).join('-');

      return {
        id,
        filename: originalName,
        uploadedAt: stats.birthtime,
        size: stats.size
      };
    });

    res.json({ clauses });
  } catch (error) {
    console.error('List error:', error);
    res.status(500).json({ error: 'Failed to list approved clauses' });
  }
};

export const deleteApprovedClause = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const approvedDir = path.join(__dirname, '../../approved');
    const files = fs.readdirSync(approvedDir);
    const fileToDelete = files.find(f => f.startsWith(id));

    if (!fileToDelete) {
      return res.status(404).json({ error: 'Approved clause not found' });
    }

    fs.unlinkSync(path.join(approvedDir, fileToDelete));

    res.json({
      success: true,
      message: 'Approved clause deleted successfully'
    });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Failed to delete approved clause' });
  }
};
