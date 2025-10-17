import OpenAI from 'openai';

// Lazy-initialize OpenAI client to ensure environment variables are loaded
let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openai) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY environment variable is not set');
    }
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }
  return openai;
}

export interface ClauseIssue {
  section: string;
  issue: string;
  approvedVersion: string;
  contractVersion: string;
  severity: 'high' | 'medium' | 'low';
  suggestion: string;
}

export interface AnalysisResult {
  summary: string;
  issues: ClauseIssue[];
  overallRisk: 'high' | 'medium' | 'low';
}

export async function analyzeContractWithAI(
  contractText: string,
  approvedClausesText: string
): Promise<AnalysisResult> {
  try {
    const prompt = `You are a legal contract analysis AI. Your task is to compare a contract against approved clauses and identify discrepancies, missing terms, or deviations.

APPROVED CLAUSES:
${approvedClausesText}

CONTRACT TO REVIEW:
${contractText}

Please analyze the contract and:
1. Identify any clauses that deviate from the approved versions
2. Find missing important clauses that should be present
3. Highlight potentially problematic terms
4. Suggest specific changes to align with approved clauses

Respond in JSON format with the following structure:
{
  "summary": "Brief overall assessment",
  "issues": [
    {
      "section": "Section name or number",
      "issue": "Description of the issue",
      "approvedVersion": "What the approved clause says",
      "contractVersion": "What the contract currently says",
      "severity": "high|medium|low",
      "suggestion": "Specific change recommendation"
    }
  ],
  "overallRisk": "high|medium|low"
}`;

    const client = getOpenAIClient();
    const response = await client.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are a legal contract analysis expert. Always respond with valid JSON.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
      max_tokens: 4000
    });

    const result = response.choices[0].message.content;

    if (!result) {
      throw new Error('No response from AI');
    }

    return JSON.parse(result) as AnalysisResult;
  } catch (error) {
    console.error('AI analysis error:', error);
    throw new Error('Failed to analyze contract with AI');
  }
}

export async function analyzeContractWithVision(
  contractImages: string[],
  approvedClausesText: string
): Promise<AnalysisResult> {
  try {
    const client = getOpenAIClient();

    // Prepare image content for vision API
    const imageContent = contractImages.map(base64Image => ({
      type: 'image_url' as const,
      image_url: {
        url: `data:image/png;base64,${base64Image}`
      }
    }));

    const prompt = `You are a legal contract analysis AI. Your task is to analyze the contract images and compare them against approved clauses.

APPROVED CLAUSES:
${approvedClausesText}

Please analyze the contract shown in the images and:
1. Identify any clauses that deviate from the approved versions
2. Find missing important clauses that should be present
3. Highlight potentially problematic terms
4. Suggest specific changes to align with approved clauses
5. IMPORTANT: Extract the exact text from each problematic section you identify

Respond in JSON format with the following structure:
{
  "summary": "Brief overall assessment",
  "issues": [
    {
      "section": "Section name or number",
      "issue": "Description of the issue",
      "approvedVersion": "What the approved clause says",
      "contractVersion": "Exact text from the contract",
      "severity": "high|medium|low",
      "suggestion": "Specific change recommendation"
    }
  ],
  "overallRisk": "high|medium|low"
}`;

    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: prompt
            },
            ...imageContent
          ]
        }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
      max_tokens: 4000
    });

    const result = response.choices[0].message.content;

    if (!result) {
      throw new Error('No response from AI');
    }

    return JSON.parse(result) as AnalysisResult;
  } catch (error) {
    console.error('AI vision analysis error:', error);
    throw new Error('Failed to analyze contract with AI vision');
  }
}
