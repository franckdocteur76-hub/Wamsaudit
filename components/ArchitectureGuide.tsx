
import React from 'react';

const steps = [
  {
    title: "1. Crawler (Spidering)",
    description: "Use ZAP's Spider API to discover all reachable endpoints. This builds the 'attack surface' map.",
    icon: "fa-spider"
  },
  {
    title: "2. Passive Scanning",
    description: "Analyze HTTP messages (requests/responses) without sending new malicious payloads. Good for header/cookie checks.",
    icon: "fa-eye"
  },
  {
    title: "3. Active Scanning",
    description: "Launch safe, non-destructive payloads to test for SQLi, XSS, and Path Traversal. ZAP handles the heavy lifting.",
    icon: "fa-shield-virus"
  },
  {
    title: "4. Report Generation",
    description: "Aggregate ZAP's JSON/XML alerts into a professional HTML/PDF layout for stakeholders.",
    icon: "fa-file-contract"
  }
];

export const ArchitectureGuide: React.FC = () => {
  return (
    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <i className="fas fa-graduation-cap text-indigo-400"></i>
        Mentor's Guide: Project Architecture
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 hover:border-indigo-500 transition-colors group">
            <div className="w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-indigo-500/20">
              <i className={`fas ${step.icon} text-indigo-400`}></i>
            </div>
            <h3 className="font-semibold text-slate-200 mb-2">{step.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
        <h4 className="text-sm font-bold text-blue-300 uppercase tracking-wider mb-2">Internal Backend Structure</h4>
        <div className="mono text-xs text-blue-100/80 space-y-1">
          <p>app/</p>
          <p>├── main.py (FastAPI Routes)</p>
          <p>├── core/ (ZAP API integration)</p>
          <p>├── schemas/ (Pydantic Models)</p>
          <p>├── templates/ (Jinja2 Reports)</p>
          <p>└── db/ (SQLite session handling)</p>
        </div>
      </div>
    </div>
  );
};
