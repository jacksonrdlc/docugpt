import fs from 'fs';
import path from 'path';
import { extractTextFromPDF } from './pdfService';

export async function getApprovedClausesText(): Promise<string> {
  try {
    const approvedDir = path.join(__dirname, '../../approved');

    if (!fs.existsSync(approvedDir)) {
      return '';
    }

    const files = fs.readdirSync(approvedDir);

    if (files.length === 0) {
      return '';
    }

    const clauseTexts = await Promise.all(
      files.map(async (file) => {
        const filePath = path.join(approvedDir, file);
        const text = await extractTextFromPDF(filePath);
        return `\n\n=== APPROVED CLAUSE DOCUMENT: ${file} ===\n${text}`;
      })
    );

    return clauseTexts.join('\n');
  } catch (error) {
    console.error('Error reading approved clauses:', error);
    throw new Error('Failed to read approved clauses');
  }
}
