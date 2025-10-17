import fs from 'fs';
import pdfParse from 'pdf-parse';
import path from 'path';
import { pdfToPng } from 'pdf-to-png-converter';

export async function extractTextFromPDF(filePath: string): Promise<string> {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    console.error('PDF extraction error:', error);
    throw new Error('Failed to extract text from PDF');
  }
}

export async function convertPDFToImages(filePath: string): Promise<string[]> {
  try {
    console.log('Converting PDF to images:', filePath);

    // Convert PDF to PNG images
    const pngPages = await pdfToPng(filePath, {
      disableFontFace: false,
      useSystemFonts: false,
      viewportScale: 2.0,
      outputFolder: path.join(path.dirname(filePath), 'temp-images')
    });

    console.log(`Converted ${pngPages.length} pages to images`);

    // Convert to base64
    const base64Images = pngPages.map((page: any) => {
      return page.content.toString('base64');
    });

    return base64Images;
  } catch (error) {
    console.error('PDF to image conversion error:', error);
    throw new Error('Failed to convert PDF to images');
  }
}
