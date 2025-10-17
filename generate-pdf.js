const PDFDocument = require('pdfkit');
const fs = require('fs');

// Create a document with letter size
const doc = new PDFDocument({
  margin: 72,  // 1 inch margins
  size: 'LETTER'
});

// Pipe to a file
doc.pipe(fs.createWriteStream('approved-clauses-sample.pdf'));

// Helper function to add section
function addSection(title, content) {
  // Check if we need a new page
  if (doc.y > 650) {
    doc.addPage();
  }

  doc.fontSize(12).font('Helvetica-Bold').text(title);
  doc.moveDown(0.3);
  doc.fontSize(11).font('Helvetica').text(content, { align: 'justify' });
  doc.moveDown(0.8);
}

// Header
doc.fontSize(16).font('Helvetica-Bold').text('APPROVED STANDARD CONTRACT CLAUSES', { align: 'center' });
doc.moveDown(0.5);
doc.fontSize(11).font('Helvetica-Oblique').text('Company Standard Terms - Version 2.1', { align: 'center' });
doc.moveDown(0.3);
doc.fontSize(10).text('Effective Date: January 1, 2025', { align: 'center' });
doc.moveDown(2);

doc.font('Helvetica');

// Document body
addSection(
  '1. DUTIES AND SCOPE OF SERVICES',
  'CONSULTANT agrees to exercise special skill to accomplish results in a manner reasonably satisfactory to COMMISSION. All work shall be performed in accordance with industry best practices and applicable professional standards. CONSULTANT shall dedicate sufficient resources to meet project deadlines and quality requirements. Progress reports shall be submitted bi-weekly (every 14 days) with detailed status updates.'
);

addSection(
  '2. COMPENSATION AND PAYMENT TERMS',
  'Total payment shall not exceed the amount specified in the Fee Schedule. Progress payments will be made within fifteen (15) calendar days of invoice receipt. Invoices must be submitted monthly and include itemized time records, expense receipts, and progress reports. Late payments shall accrue interest at 1.5% per month (18% annual percentage rate). Transportation and subsistence costs shall not exceed current U.S. GSA rates. All milestone cost estimates must be approved in writing before work commences.'
);

addSection(
  '3. TERM AND TERMINATION',
  'This Agreement shall commence on the effective date and continue until completion unless earlier terminated. COMMISSION may terminate this Agreement for convenience with sixty (60) days written notice. Upon termination, COMMISSION shall pay CONSULTANT for all satisfactory work completed through the termination date, plus reasonable wind-down costs not to exceed 10% of completed work value. CONSULTANT may terminate with one hundred twenty (120) days advance written notice. Early termination by CONSULTANT may result in liability for reprocurement costs.'
);

addSection(
  '4. INDEMNIFICATION',
  'Each party shall indemnify, defend, and hold harmless the other party from and against claims, demands, losses, damages, or liabilities arising solely from its own negligence, recklessness, or willful misconduct. Indemnification obligations shall be limited to direct damages only and shall not exceed the total contract value. Neither party shall be liable for indirect, incidental, consequential, special, or punitive damages, including but not limited to loss of profits, loss of data, or business interruption. This limitation applies regardless of the form of action, whether in contract, tort, negligence, strict liability, or otherwise.'
);

addSection(
  '5. INSURANCE REQUIREMENTS',
  'CONSULTANT shall maintain, at its sole cost and expense, the following minimum insurance coverage: (A) Workers\' Compensation in statutorily required amounts; (B) Commercial General Liability Insurance of $2,000,000 combined single limit per occurrence for bodily injury, personal injury, and property damage; (C) Professional Liability (Errors & Omissions) Insurance of $2,000,000 per claim and aggregate; (D) Cyber Liability Insurance of $1,000,000 per occurrence covering data breach and network security failures. All policies shall name COMMISSION as additional insured and provide sixty (60) days advance written notice of cancellation, non-renewal, or material modification. CONSULTANT shall provide certificates of insurance prior to commencing work.'
);

addSection(
  '6. INTELLECTUAL PROPERTY AND WORK PRODUCT',
  'All work product, materials, data, information, documents, deliverables, inventions, designs, specifications, reports, and other items created or developed by CONSULTANT under this Agreement shall be deemed "works made for hire" under copyright law and shall be the sole and exclusive property of COMMISSION. To the extent any work product does not qualify as work made for hire, CONSULTANT hereby assigns all right, title, and interest, including all intellectual property rights, to COMMISSION. CONSULTANT retains ownership of pre-existing materials and grants COMMISSION a perpetual, irrevocable, worldwide, royalty-free, non-exclusive license to use such pre-existing materials as incorporated into the deliverables. CONSULTANT may use work product for portfolio or marketing purposes only with prior written consent from COMMISSION.'
);

addSection(
  '7. CONFIDENTIALITY',
  'All information, materials, data, and documents exchanged between the parties, whether written, oral, electronic, or visual, shall be deemed confidential and proprietary. Each party agrees to maintain such information in strict confidence for a period of five (5) years following termination of this Agreement. Confidential information shall not be disclosed to third parties without prior written consent, except as required by applicable law, court order, or governmental regulation, provided that the disclosing party provides advance written notice to the other party. These confidentiality obligations shall survive termination or expiration of this Agreement.'
);

addSection(
  '8. DISPUTE RESOLUTION',
  'Any dispute, controversy, or claim arising out of or relating to this Agreement, or breach thereof, shall be resolved as follows: (A) The parties shall first attempt to resolve the dispute through good faith negotiation for thirty (30) days; (B) If negotiation fails, the parties shall participate in non-binding mediation with a mutually agreed-upon mediator within sixty (60) days; (C) If mediation is unsuccessful, the dispute shall be resolved by binding arbitration under the Commercial Arbitration Rules of the American Arbitration Association (AAA). Arbitration shall be conducted in the jurisdiction where COMMISSION\'s principal office is located. Each party shall bear its own costs and expenses unless the arbitrator awards costs to the prevailing party. Judgment upon any arbitration award may be entered in any court having jurisdiction.'
);

// New page for additional terms
doc.addPage();

addSection(
  '9. LIMITATION OF LIABILITY',
  'Except for breaches of confidentiality obligations, intellectual property infringement, or gross negligence and willful misconduct, neither party\'s total aggregate liability under this Agreement shall exceed the total fees paid or payable to CONSULTANT during the twelve (12) month period immediately preceding the event giving rise to liability. This limitation applies to all claims in the aggregate, including claims for breach of contract, breach of warranty, negligence, strict liability, misrepresentation, and other torts. IN NO EVENT SHALL EITHER PARTY BE LIABLE FOR INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, EXEMPLARY, OR PUNITIVE DAMAGES.'
);

addSection(
  '10. CHANGE ORDERS AND MODIFICATIONS',
  'All changes, modifications, or amendments to the scope of work, schedule, budget, deliverables, or any other material terms must be documented in a written Change Order signed by authorized representatives of both parties before any such changes are implemented or additional work is performed. Each Change Order shall include: (A) detailed description of the proposed change; (B) analysis of impact on project schedule; (C) itemized cost impact; (D) revised deliverables and acceptance criteria; (E) any other affected contract terms. Change Orders that are not properly executed in writing prior to performance of the changed work shall be deemed void and unenforceable.'
);

addSection(
  '11. KEY PERSONNEL',
  'The key personnel identified in the Fee Schedule are essential to this Agreement. CONSULTANT shall not remove, replace, or reassign key personnel without thirty (30) days prior written notice to COMMISSION and receipt of COMMISSION\'s written approval. Any replacement personnel must possess equivalent or superior qualifications, skills, and experience. COMMISSION may request removal of CONSULTANT personnel for reasonable cause with five (5) business days written notice, and CONSULTANT shall promptly provide qualified replacement personnel at no additional cost.'
);

addSection(
  '12. AUDIT RIGHTS',
  'COMMISSION reserves the right to audit CONSULTANT\'s books, records, and accounts relating to this Agreement upon fifteen (15) calendar days advance written notice, during normal business hours, and no more than once per contract year. CONSULTANT shall maintain all such records for five (5) years following final payment or completion of any required audit, whichever is later. If any audit reveals overbilling or improper charges exceeding five percent (5%) of amounts paid during the audited period, CONSULTANT shall promptly reimburse such excess amounts plus the reasonable costs of conducting the audit.'
);

addSection(
  '13. SUBCONTRACTING RESTRICTIONS',
  'CONSULTANT shall perform the work with resources available within its own organization. No portion of the work shall be subcontracted without prior written authorization from COMMISSION, except for subconsultants expressly identified in the approved Fee Schedule. Any approved subcontract must flow down all applicable terms and conditions of this Agreement. CONSULTANT remains fully responsible for all work performed by subconsultants and shall not be relieved of any obligations under this Agreement by virtue of subcontracting.'
);

addSection(
  '14. INDEPENDENT CONTRACTOR STATUS',
  'CONSULTANT is and shall remain an independent contractor in performing all services under this Agreement. CONSULTANT is not an employee, agent, partner, or joint venturer of COMMISSION. CONSULTANT shall be solely responsible for all taxes, withholdings, and other statutory or contractual obligations of any kind, including but not limited to workers\' compensation, unemployment insurance, social security, and income taxes. CONSULTANT has no authority to bind COMMISSION to any obligation or to make representations on behalf of COMMISSION.'
);

addSection(
  '15. COMPLIANCE WITH LAWS',
  'CONSULTANT shall comply with all applicable federal, state, and local laws, regulations, ordinances, and requirements in performing services under this Agreement. This includes but is not limited to employment laws, tax laws, data protection and privacy laws, environmental regulations, safety requirements, and professional licensing requirements. CONSULTANT shall maintain all necessary licenses, permits, and certifications required to perform the services.'
);

// Footer
doc.moveDown(2);
doc.fontSize(10).font('Helvetica-Oblique');
doc.text('This document contains approved standard clauses for professional services agreements.', { align: 'center' });
doc.text('Approved by Legal Department - January 15, 2025', { align: 'center' });

// Finalize PDF
doc.end();

console.log('✅ Professional PDF generated: approved-clauses-sample.pdf');
console.log('📄 This document contains approved clauses that differ from the sample contract in several key areas:');
console.log('   - Termination: 60 days notice vs 30 days');
console.log('   - Payment: 15 days vs 45+ days, with interest penalties');
console.log('   - Insurance: $2M limits vs $1M, includes cyber liability');
console.log('   - IP: Work for hire vs license grant');
console.log('   - And many more differences for AI to detect!');
