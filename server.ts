import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Health check route
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Housing Advisor Endpoint
app.post("/api/advisor", async (req, res) => {
  try {
    const { userProfile, userQuestion } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured on the server.",
      });
    }

    const systemInstruction = `
You are an expert Singapore HDB Housing Financial & Strategy Advisor specializing in single Singaporeans aged 35 and above under the Single Singapore Citizen Scheme (SSCS) and Joint Singles Scheme (JSS).

You have deep, up-to-date knowledge of Singapore HDB policies (including 2024/2025/2026 framework updates like Standard/Plus/Prime flat classifications, HDB Flat Eligibility (HFE) letter, CPF Housing Grants for Singles, EHG for Singles up to $40,000, Single Grant up to $40,000, Proximity Housing Grant PHG up to $10,000, MSR 30% rule, HDB Loan 2.6% interest & 75% LTV, TDSR 55%, and the CPF Balestier rule for flats with remaining lease covering up to age 95).

Provide concise, highly tailored, practical advice for the user based on their specific financial profile.
Format your output cleanly in Markdown with bold key figures, bullet points, and actionable next steps.
Keep tone professional, encouraging, objective, and Singapore-context accurate (use S$, CPF OA, BTO 2-Room Flexi, Resale 2/3/4/5-Room, HFE, etc.).
`;

    const prompt = `
User Profile for Single Buyer (Age 35+):
- Age: ${userProfile?.age || 35}
- Monthly Gross Income: S$ ${userProfile?.monthlyIncome || 4500}
- CPF Ordinary Account (OA): S$ ${userProfile?.cpfOa || 50000}
- Cash Savings: S$ ${userProfile?.cashSavings || 30000}
- Existing Monthly Debt Payments: S$ ${userProfile?.monthlyDebt || 0}
- Desired Flat Type: ${userProfile?.flatType || "3-Room Resale"}
- Preferred Town / Estate: ${userProfile?.preferredTown || "Bedok"}
- Lease Preference: ${userProfile?.leasePreference || "Full Lease (70-99 yrs)"}
- Max Budget Calculated: S$ ${userProfile?.maxBudget || "N/A"}

User Question or Request:
"${userQuestion || "Analyze my financial readiness, grant options, and recommend the best housing pathway for me as a single Singaporean."}"

Please provide a structured response covering:
1. **Financial Feasibility & Grant Summary** (EHG, Single Grant, PHG, loan capacity)
2. **Recommended Housing Pathways** (BTO 2-Room Flexi vs Resale 2/3/4-Room)
3. **Lease & CPF Impact** (How their remaining lease choice affects CPF usage and valuation limits)
4. **Actionable Next Steps** (HFE Application & document prep)
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const adviceText = response.text || "No response generated.";
    return res.json({ advice: adviceText });
  } catch (err: any) {
    console.error("Error in AI Housing Advisor endpoint:", err);
    return res.status(500).json({
      error: "Failed to generate housing advice.",
      details: err.message || String(err),
    });
  }
});

// Vite Middleware or Static Production Serving
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HDB Housing Decision Engine server running on http://0.0.0.0:${PORT}`);
  });
}

setupViteOrStatic();
