import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { extractTextFromPDF, convertPDFToImages } from '../services/pdfService';
import { analyzeContractWithAI, analyzeContractWithVision } from '../services/aiService';
import { generateRedlinedDocument } from '../services/documentService';
import { getApprovedClausesText } from '../services/approvedClausesService';

// Store analysis results in memory (in production, use a database)
const analysisResults = new Map<string, any>();

export const uploadContract = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const contractId = path.parse(req.file.filename).name.split('-')[0];

    res.json({
      success: true,
      contractId,
      filename: req.file.originalname,
      message: 'Contract uploaded successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload contract' });
  }
};

export const analyzeContract = async (req: Request, res: Response) => {
  try {
    const { contractId, filename } = req.body;

    if (!contractId || !filename) {
      return res.status(400).json({ error: 'Contract ID and filename required' });
    }

    // Find the contract file
    const uploadsDir = path.join(__dirname, '../../uploads');
    const files = fs.readdirSync(uploadsDir);
    const contractFile = files.find(f => f.startsWith(contractId));

    if (!contractFile) {
      return res.status(404).json({ error: 'Contract file not found' });
    }

    const contractPath = path.join(uploadsDir, contractFile);

    // Convert PDF to images for vision analysis
    const contractImages = await convertPDFToImages(contractPath);

    // Also extract text as fallback
    const contractText = await extractTextFromPDF(contractPath);

    // Get approved clauses text
    const approvedClausesText = await getApprovedClausesText();

    if (!approvedClausesText || approvedClausesText.length === 0) {
      return res.status(400).json({
        error: 'No approved clauses found. Please upload approved clause documents first.'
      });
    }

    // Analyze contract against approved clauses using AI Vision
    console.log(`Analyzing contract with ${contractImages.length} pages using GPT-4 Vision...`);
    const analysis = await analyzeContractWithVision(contractImages, approvedClausesText);

    // Generate redlined Word document
    const documentId = await generateRedlinedDocument(contractText, analysis, filename);

    // Store analysis results
    analysisResults.set(documentId, {
      contractId,
      analysis,
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      documentId,
      analysis,
      message: 'Contract analyzed successfully'
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze contract' });
  }
};

export const downloadDocument = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const generatedDir = path.join(__dirname, '../../generated');
    const files = fs.readdirSync(generatedDir);
    const docFile = files.find(f => f.startsWith(id));

    if (!docFile) {
      return res.status(404).json({ error: 'Document not found' });
    }

    const filePath = path.join(generatedDir, docFile);

    res.download(filePath, `redlined-contract-${id}.docx`, (err) => {
      if (err) {
        console.error('Download error:', err);
        res.status(500).json({ error: 'Failed to download document' });
      }
    });
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ error: 'Failed to download document' });
  }
};
