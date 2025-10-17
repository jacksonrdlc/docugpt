# DocuGPT - AI-Powered Contract Review & Redlining

DocuGPT is a web application that uses OpenAI's GPT-4 to automatically review contracts, compare them against approved clauses, and generate redlined Word documents with detailed annotations and recommendations.

## Features

- 🎯 **Drag & Drop Interface** - Simple, intuitive UI for uploading contracts
- 🤖 **AI-Powered Analysis** - GPT-4 analyzes contracts against your approved clauses
- 📄 **PDF Text Extraction** - Automatically extracts text from PDF contracts
- 📝 **Word Document Generation** - Creates professional .docx files with redlines and comments
- 🎨 **Beautiful Scanning Animation** - Visual feedback during upload and analysis
- 📚 **Approved Clause Management** - Upload and manage your reference documents
- ⚡ **Fast & Responsive** - Built with modern tech stack for optimal performance

## Tech Stack

### Frontend
- **Svelte** - Reactive UI framework
- **TypeScript** - Type-safe JavaScript
- **TailwindCSS** - Utility-first styling
- **Vite** - Fast build tool

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **TypeScript** - Type-safe server code
- **Multer** - File upload handling

### AI & Document Processing
- **OpenAI GPT-4** - Contract analysis
- **pdf-parse** - PDF text extraction
- **docx** - Word document generation

## Prerequisites

- Node.js 18+ and npm
- OpenAI API key

## Installation

1. **Clone the repository**
   ```bash
   cd /Users/jack.rudelic/projects/labs/DocuGPT
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install server dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Install client dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

5. **Set up environment variables**
   ```bash
   cd server
   cp .env.example .env
   ```

   Edit `server/.env` and add your OpenAI API key:
   ```
   PORT=3001
   OPENAI_API_KEY=sk-your-openai-api-key-here
   NODE_ENV=development
   ```

## Running the Application

### Development Mode (Recommended)

From the root directory, run both frontend and backend concurrently:

```bash
npm run dev
```

This will start:
- **Backend** at http://localhost:3001
- **Frontend** at http://localhost:5173

### Run Separately

**Terminal 1 - Backend:**
```bash
npm run dev:server
```

**Terminal 2 - Frontend:**
```bash
npm run dev:client
```

## Usage

### 1. Upload Approved Clauses

Before reviewing contracts, upload your approved clause documents:

1. Navigate to the **"Manage Approved Clauses"** tab
2. Upload PDF files containing your standard/approved contract clauses
3. These will be used as reference documents for comparison

### 2. Review a Contract

1. Switch to the **"Upload Contract"** tab
2. Drag and drop a contract PDF or click to browse
3. Watch the scanning animation while the AI analyzes the document
4. Review the analysis results showing:
   - Overall risk level (High/Medium/Low)
   - Executive summary
   - Specific issues with severity ratings
   - Side-by-side comparison of current vs. approved clauses
   - Recommendations for each issue
5. Download the redlined Word document with all annotations

### 3. Review the Generated Document

The downloaded .docx file includes:
- Title page with risk assessment
- Executive summary
- Detailed issue breakdown with:
  - Current contract language (in red/italics)
  - Approved clause language (in blue)
  - Specific recommendations
- Complete original contract text in appendix

## Project Structure

```
DocuGPT/
├── client/                  # Svelte frontend
│   ├── src/
│   │   ├── components/      # UI components
│   │   │   ├── App.svelte
│   │   │   ├── ContractUpload.svelte
│   │   │   ├── ScanningAnimation.svelte
│   │   │   └── ApprovedClauses.svelte
│   │   ├── main.ts
│   │   └── app.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── server/                  # Express backend
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   │   ├── contractController.ts
│   │   │   └── approvedClausesController.ts
│   │   ├── routes/          # API routes
│   │   │   ├── contract.ts
│   │   │   └── approvedClauses.ts
│   │   ├── services/        # Business logic
│   │   │   ├── aiService.ts
│   │   │   ├── pdfService.ts
│   │   │   ├── documentService.ts
│   │   │   └── approvedClausesService.ts
│   │   └── index.ts
│   ├── uploads/             # Temporary contract uploads
│   ├── approved/            # Approved clause documents
│   ├── generated/           # Generated redlined docs
│   ├── package.json
│   └── tsconfig.json
│
├── package.json             # Root package.json
└── README.md
```

## API Endpoints

### Contract Endpoints

- `POST /api/contract/upload` - Upload a contract PDF
- `POST /api/contract/analyze` - Analyze uploaded contract
- `GET /api/contract/download/:id` - Download redlined document

### Approved Clauses Endpoints

- `POST /api/approved/upload` - Upload approved clause document
- `GET /api/approved/list` - List all approved clause documents
- `DELETE /api/approved/:id` - Delete an approved clause document

### Health Check

- `GET /api/health` - Check API status

## Building for Production

### Build both client and server:
```bash
npm run build
```

### Run production server:
```bash
npm start
```

## How It Works

1. **Document Upload**
   - User uploads a contract PDF via drag-and-drop
   - File is validated and stored temporarily
   - Text is extracted using pdf-parse

2. **AI Analysis**
   - Approved clause documents are loaded
   - Contract text and approved clauses sent to GPT-4
   - AI identifies discrepancies, missing clauses, and risks
   - Returns structured analysis with issues and recommendations

3. **Document Generation**
   - Analysis results formatted into Word document
   - Uses docx library to create professional formatting
   - Includes color-coding for current vs. approved versions
   - Adds severity indicators and recommendations

4. **Download**
   - User downloads the redlined .docx file
   - Contains all analysis, comparisons, and suggestions
   - Ready for review and action

## Customization

### Modify AI Prompt

Edit `server/src/services/aiService.ts` to customize how GPT-4 analyzes contracts.

### Change UI Theme

Edit `client/tailwind.config.js` and `client/src/app.css` for styling changes.

### Adjust Document Format

Modify `server/src/services/documentService.ts` to change the Word document layout.

## Troubleshooting

### "No approved clauses found" error
- Make sure you've uploaded at least one approved clause document in the "Manage Approved Clauses" tab

### OpenAI API errors
- Verify your API key is correct in `server/.env`
- Check you have sufficient credits in your OpenAI account
- Ensure you have access to GPT-4 API

### File upload fails
- Check file size is under 10MB
- Ensure file is a valid PDF
- Verify server/uploads directory has write permissions

### Port already in use
- Change PORT in `server/.env` to a different port
- Update proxy settings in `client/vite.config.ts` accordingly

## Performance Tips

- Keep approved clause documents concise and well-organized
- Large contracts may take longer to process (GPT-4 token limits)
- Consider breaking very large contracts into sections

## Security Notes

- Never commit `.env` file to version control
- Store OpenAI API key securely
- In production, add authentication/authorization
- Implement rate limiting for API endpoints
- Set up file upload size limits

## Future Enhancements

- [ ] User authentication
- [ ] Database integration for storing analysis history
- [ ] Support for more document formats (DOCX input)
- [ ] Batch processing of multiple contracts
- [ ] Custom clause libraries per project
- [ ] Export to different formats (PDF, HTML)
- [ ] Email notifications when analysis complete
- [ ] Collaboration features for team reviews

## License

ISC

## Contributing

Contributions welcome! Please open an issue or submit a pull request.

## Support

For issues or questions, please open an issue on GitHub.

---

**Built with ❤️ using Svelte, TypeScript, and OpenAI GPT-4**
