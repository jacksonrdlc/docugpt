import { Document, Paragraph, TextRun, AlignmentType, HeadingLevel, CommentRangeStart, CommentRangeEnd, Comment } from 'docx';
import { AnalysisResult, ClauseIssue } from './aiService';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export async function generateRedlinedDocument(
  contractText: string,
  analysis: AnalysisResult,
  originalFilename: string
): Promise<string> {
  try {
    const documentId = uuidv4();

    // Parse contract into paragraphs
    const contractParagraphs = contractText.split('\n').filter(line => line.trim().length > 0);

    const sections = [];
    const comments: Comment[] = [];
    let commentId = 0;

    // Process each paragraph and add redlines/comments for issues
    contractParagraphs.forEach((para, paraIndex) => {
      const paragraphChildren: any[] = [];
      let hasIssue = false;
      let relatedIssues: ClauseIssue[] = [];

      // Check if this paragraph relates to any issues
      analysis.issues.forEach(issue => {
        // Check if issue section or text appears in this paragraph
        if (para.toLowerCase().includes(issue.section.toLowerCase()) ||
            (issue.contractVersion && para.includes(issue.contractVersion.substring(0, 50)))) {
          hasIssue = true;
          relatedIssues.push(issue);
        }
      });

      if (hasIssue && relatedIssues.length > 0) {
        // Add original text with strikethrough (red)
        paragraphChildren.push(
          new TextRun({
            text: para,
            strike: true,
            color: 'FF0000'
          })
        );

        // Add line break
        paragraphChildren.push(new TextRun({ text: '', break: 1 }));

        // Add suggested revision (blue)
        relatedIssues.forEach(issue => {
          paragraphChildren.push(
            new TextRun({
              text: `[REVISED: ${issue.suggestion}]`,
              color: '0000FF',
              bold: true
            })
          );

          paragraphChildren.push(new TextRun({ text: '', break: 1 }));

          paragraphChildren.push(
            new TextRun({
              text: `[APPROVED LANGUAGE: ${issue.approvedVersion}]`,
              color: '0000FF',
              italics: true
            })
          );
        });

        sections.push(
          new Paragraph({
            children: paragraphChildren,
            spacing: { before: 200, after: 200 }
          })
        );
      } else {
        // No issues - keep original text
        sections.push(
          new Paragraph({
            text: para,
            spacing: { before: 100, after: 100 }
          })
        );
      }
    });

    // Add summary at the end
    sections.push(
      new Paragraph({
        text: '',
        pageBreakBefore: true
      }),
      new Paragraph({
        text: 'REDLINE SUMMARY',
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER,
        spacing: { after: 400 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: 'Total Changes: ',
            bold: true
          }),
          new TextRun({
            text: `${analysis.issues.length}`
          })
        ],
        spacing: { after: 200 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: 'Risk Level: ',
            bold: true
          }),
          new TextRun({
            text: analysis.overallRisk.toUpperCase(),
            bold: true,
            color: analysis.overallRisk === 'high' ? 'FF0000' :
                   analysis.overallRisk === 'medium' ? 'FFA500' : '00FF00'
          })
        ],
        spacing: { after: 400 }
      }),
      new Paragraph({
        text: 'Summary:',
        bold: true,
        spacing: { after: 100 }
      }),
      new Paragraph({
        text: analysis.summary,
        spacing: { after: 400 }
      }),
      new Paragraph({
        text: 'Legend:',
        bold: true,
        spacing: { before: 400, after: 200 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: 'Red strikethrough text',
            strike: true,
            color: 'FF0000'
          }),
          new TextRun({
            text: ' = Text to be deleted or modified'
          })
        ],
        spacing: { after: 100 }
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: 'Blue text',
            color: '0000FF',
            bold: true
          }),
          new TextRun({
            text: ' = Suggested revisions and approved language'
          })
        ],
        spacing: { after: 100 }
      })
    );

    // Create document
    const doc = new Document({
      sections: [{
        properties: {},
        children: sections
      }]
    });

    // Save document
    const generatedDir = path.join(__dirname, '../../generated');
    const filename = `${documentId}-redlined-contract.docx`;
    const filePath = path.join(generatedDir, filename);

    // Convert to buffer and save
    const Packer = await import('docx').then(m => m.Packer);
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(filePath, buffer);

    return documentId;
  } catch (error) {
    console.error('Document generation error:', error);
    throw new Error('Failed to generate redlined document');
  }
}
