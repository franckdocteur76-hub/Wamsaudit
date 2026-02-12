
import { GoogleGenAI, Type } from "@google/genai";
import { Severity, Vulnerability } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSecurityResults = async (targetUrl: string): Promise<Vulnerability[]> => {
  const prompt = `Act as a senior cybersecurity auditor. Provide a simulated non-destructive security scan report for the target URL: ${targetUrl}. 
  If the URL hints at "OWASP Juice Shop" or "DVWA", include realistic findings typical for those environments.
  Focus on: Security Headers, Cookie Flags, SQL Injection (detection only), XSS (detection only), and CORS.
  Return the findings in a structured JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              severity: { type: Type.STRING, enum: Object.values(Severity) },
              remediation: { type: Type.STRING },
              owaspCategory: { type: Type.STRING },
              location: { type: Type.STRING },
              evidence: { type: Type.STRING }
            },
            required: ["name", "description", "severity", "remediation", "owaspCategory"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const results = JSON.parse(text);
    return results.map((v: any, index: number) => ({
      ...v,
      id: `vuln-${index}`
    }));
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return [];
  }
};

export const generateProfessionalReportSummary = async (targetUrl: string, vulns: Vulnerability[]) => {
  const prompt = `Generate a high-level executive summary for a security audit report.
  Target: ${targetUrl}
  Findings Count: ${vulns.length}
  High Severity Count: ${vulns.filter(v => v.severity === Severity.HIGH || v.severity === Severity.CRITICAL).length}
  
  Write a professional 2-paragraph summary highlighting the security posture and immediate action items.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "Audit summary could not be generated at this time.";
  }
};
