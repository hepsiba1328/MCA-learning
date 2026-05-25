import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with safety checks and telemetry user-agent
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("⚠️ GEMINI_API_KEY environment variable is not configured or holds a placeholder.");
}

// 1. API: AI Explainer Endpoint
app.post("/api/ai/explain", async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: "AI Service is temporarily unavailable. Please verify that your GEMINI_API_KEY is configured in Settings > Secrets.",
      });
    }

    const { questionTitle, company, type, codeSnippet, userSolution } = req.body;

    if (!questionTitle) {
      return res.status(400).json({ error: "questionTitle is required" });
    }

    let prompt = "";
    if (type === "coding") {
      prompt = `You are an elite technical interview mentor helping an MCA (Master of Computer Applications) student prepare for campus placements.
The student wants an extensive, easy-to-understand explanation for this coding problem:

Problem Name: "${questionTitle}"
Target Placement Company: "${company || "Placement Exams"}"

${userSolution ? `The student wrote this solution:\n\`\`\`\n${userSolution}\n\`\`\`\nPlease review their solution. Code-review it, find any bugs or edge cases, point out improvements, and show a pristine optimized solution.` : ""}
${codeSnippet ? `The problem has this starter snippet / context:\n\`\`\`\n${codeSnippet}\n\`\`\`` : ""}

Please generate an expert placement preparation breakdown structured as follows:
1. **Understand the Core Concept**: Explain the underlying data structure/algorithm in simple terms (e.g., Two Pointers, HashMap, DP).
2. **Step-by-Step Approach / Logic**: A high-level human rationale behind the optimal solution.
3. **Pristine Optimized Solutions**: Provide complete, well-commented code in both Python AND Java or C++ (since MCA students primarily pick these).
4. **Complexity Analysis**: Explicitly state Time Complexity and Space Complexity in standard big-O notation.
5. **Pro-Tip for Placements**: A 1-2 sentence secret hack on how this question is usually framed or tested in ${company || "MNC placement drives"}.

Make the response engaging, clear, highly scannable with bullet points, and professionally formatted in Markdown. Never include any tech-jargon metadata or simulated system logging.`;
    } else {
      prompt = `You are an elite placement recruiter mentoring an MCA student for technical interviews.
Explain this conceptual/theory interview question with absolute structural clarity:

Question: "${questionTitle}"
Target Company Context: "${company || "MNC Interviews"}"

Please generate an expert response:
1. **Simple Definition / Explanation**: A direct, crisp explanation a candidate can say out loud in 30 seconds.
2. **Deep Dive / Key Points**: Standard technical highlights, bullet lists, or comparison metrics (e.g., if it is DBMS, OOPs, OS, or Networks).
3. **Common Interviewer Follow-up Questions**: 2-3 logical sub-questions the interviewer might ask immediately next.
4. **Perfect Answer Template**: A verbatim sample of how to answer this confidently during the viva/round.

Format beautifully in Markdown, maintaining simple, readable, human labels throughout.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const explanation = response.text || "No response received from the AI model.";
    res.json({ explanation });

  } catch (error: any) {
    console.error("Gemini API Error in explain route:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// 2. API: Dynamic Practice Generator Endpoint
app.post("/api/ai/practice-tips", async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: "AI Service is temporarily unavailable. Please verify that your GEMINI_API_KEY is configured in Settings > Secrets.",
      });
    }

    const { targetCompany } = req.body;

    if (!targetCompany) {
      return res.status(400).json({ error: "targetCompany is required" });
    }

    const prompt = `You are a placement head training MCA (Master of Computer Applications) postgraduate students for an upcoming ${targetCompany} drive.
Please provide:
1. **The Core Recruitment Strategy**: 3 actionable, highly specific guidelines to clear the technical online assessment (OA) and the technical interview.
2. **Hot Core Topics**: Top 4 computer science topics heavily targeted (e.g., OOPS, DBMS, System Design, Data Structures) for ${targetCompany}.
3. **Hidden Survival Advice**: Specific tips on what this company expects from postgraduates (MCA) vs undergraduates (BTech). For instance, do they value robust project explanation, DBMS expertise, system design, or practical coding speed?

Format everything as brief, professional bullet points in clean Markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const tips = response.text || "No advice found.";
    res.json({ tips });

  } catch (error: any) {
    console.error("Gemini API Error in practice-tips route:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// 3. API: Coding Question Validator (Dry Runner Tool)
app.post("/api/ai/validate-code", async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: "AI Service is temporarily unavailable. Please verify that your GEMINI_API_KEY is configured in Settings > Secrets.",
      });
    }

    const { questionTitle, language, codeSolution } = req.body;

    if (!questionTitle || !codeSolution) {
      return res.status(400).json({ error: "questionTitle and codeSolution are required" });
    }

    const prompt = `You are a strict automated placement code compiler/reviewer. Evaluate this solution submitted by an MCA candidate.
Problem: "${questionTitle}"
Language selected: "${language}"

Candidate Code:
\`\`\`${language}
${codeSolution}
\`\`\`

Perform a dry run and analysis. Return a JSON response conforming to the schema below.
${"```json"}
{
  "compilesSuccessfully": true/false,
  "syntaxWarnings": "Any warnings/errors or clean",
  "logicCorrectness": "Correct/Partially Correct/Incorrect with brief note",
  "estimatedTimeComplexity": "O(...)",
  "estimatedSpaceComplexity": "O(...)",
  "vulnerabilities": "e.g., edge cases like empty array, overflows, null pointer handled or not",
  "score": 100 // Out of 100
}
${"```"}
Do not return any conversational text around the JSON. Return exactly a parseable JSON object.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const result = response.text ? JSON.parse(response.text.trim()) : {};
    res.json(result);

  } catch (error: any) {
    console.error("Gemini API Error in validate-code route:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// Serve Vite frontend
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Mount Vite's middleware
    app.use(vite.middlewares);
  } else {
    // Serve production static assets compiled inside dist/
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 [Full-stack Server Live] Access at http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
