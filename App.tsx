
import React, { useState, useEffect, useCallback } from 'react';
import { ArchitectureGuide } from './components/ArchitectureGuide';
import { ScanTerminal } from './components/ScanTerminal';
import { VulnerabilityList } from './components/VulnerabilityList';
import { Severity, ScanResult, Vulnerability } from './types';
import { analyzeSecurityResults, generateProfessionalReportSummary } from './services/geminiService';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [scanStatus, setScanStatus] = useState<ScanResult['status']>('QUEUED');
  const [logs, setLogs] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [summary, setSummary] = useState('');
  const [progress, setProgress] = useState(0);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, msg].slice(-100));
  };

  const runScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsScanning(true);
    setScanStatus('CRAWLING');
    setLogs([]);
    setVulnerabilities([]);
    setSummary('');
    setProgress(10);
    
    addLog(`INIT: Connecting to ZAP API on http://localhost:8080...`);
    addLog(`ENGINE: Context set for ${url}`);
    
    // Simulate Crawling
    setTimeout(() => {
      setProgress(30);
      addLog(`SPIDER: Discovery phase started. Found 12 unique endpoints.`);
      addLog(`SPIDER: Parsing /api/v1/auth...`);
      addLog(`SPIDER: Parsing /products/view/1...`);
    }, 1500);

    // Simulate Scanning
    setTimeout(async () => {
      setScanStatus('SCANNING');
      setProgress(60);
      addLog(`SCANNER: Active scan policies loaded [SQLi, XSS, Headers]`);
      addLog(`SCANNER: Testing payload against /login parameters...`);
      addLog(`DEBUG: Vulnerability detected: Missing Anti-Clickjacking Header`);
      
      const findings = await analyzeSecurityResults(url);
      setVulnerabilities(findings);
      
      const reportSummary = await generateProfessionalReportSummary(url, findings);
      setSummary(reportSummary);

      setProgress(100);
      setScanStatus('COMPLETED');
      setIsScanning(false);
      addLog(`FINISH: Scan completed. Report generated successfully.`);
    }, 4500);
  };

  const getSeverityCount = (sev: Severity) => {
    return vulnerabilities.filter(v => v.severity === sev).length;
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <i className="fas fa-shield-alt text-xl"></i>
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight">SentinelAudit</h1>
              <p className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold">Automated Web Security</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-indigo-400">Dashboard</a>
            <a href="#" className="hover:text-indigo-400">Target Config</a>
            <a href="#" className="hover:text-indigo-400">Past Scans</a>
            <button className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-700 transition-colors">
              <i className="fas fa-cog mr-2"></i> Settings
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Config & Status */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <h2 className="text-lg font-bold mb-4">Start New Audit</h2>
              <form onSubmit={runScan} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Target URL</label>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://juice-shop.herokuapp.com"
                    required
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
                <button
                  disabled={isScanning}
                  className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                    isScanning 
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  }`}
                >
                  {isScanning ? (
                    <><i className="fas fa-spinner fa-spin"></i> Auditing...</>
                  ) : (
                    <><i className="fas fa-play"></i> Launch Security Scan</>
                  )}
                </button>
              </form>
            </div>

            {isScanning && (
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 animate-pulse">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase text-slate-500">Scan Progress</span>
                  <span className="text-xs font-mono text-indigo-400">{progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-500" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-4 text-sm text-slate-400 text-center italic">
                  Performing non-destructive tests...
                </p>
              </div>
            )}

            {vulnerabilities.length > 0 && (
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h2 className="text-lg font-bold mb-4">Risk Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-red-900/20 border border-red-900/50 rounded-lg">
                    <span className="text-red-300 font-bold">Critical / High</span>
                    <span className="text-red-200 mono text-lg">{getSeverityCount(Severity.CRITICAL) + getSeverityCount(Severity.HIGH)}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-yellow-900/20 border border-yellow-900/50 rounded-lg">
                    <span className="text-yellow-300 font-bold">Medium Risk</span>
                    <span className="text-yellow-200 mono text-lg">{getSeverityCount(Severity.MEDIUM)}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-900/20 border border-blue-900/50 rounded-lg">
                    <span className="text-blue-300 font-bold">Low / Info</span>
                    <span className="text-blue-200 mono text-lg">{getSeverityCount(Severity.LOW) + getSeverityCount(Severity.INFO)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Engine Output & Findings */}
          <div className="lg:col-span-2 space-y-6">
            <ArchitectureGuide />
            
            <ScanTerminal logs={logs} />

            {scanStatus === 'COMPLETED' && vulnerabilities.length > 0 && (
              <div className="space-y-6 animate-in fade-in duration-700">
                <div className="bg-indigo-900/10 border border-indigo-500/30 rounded-xl p-6">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <i className="fas fa-file-invoice text-indigo-400"></i>
                    Executive Summary
                  </h2>
                  <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {summary}
                  </div>
                  <div className="mt-6 flex gap-4">
                    <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-lg font-bold transition-all flex items-center gap-2">
                      <i className="fas fa-file-pdf"></i> Download PDF Report
                    </button>
                    <button className="bg-slate-700 hover:bg-slate-600 text-white px-5 py-2 rounded-lg font-bold transition-all flex items-center gap-2">
                      <i className="fas fa-file-code"></i> Export JSON
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <i className="fas fa-list-ul text-indigo-400"></i>
                    Security Findings ({vulnerabilities.length})
                  </h2>
                </div>

                <VulnerabilityList vulnerabilities={vulnerabilities} />
              </div>
            )}
          </div>
        </div>
      </main>
      
      {/* Mentor Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <button className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center shadow-xl shadow-indigo-600/40 hover:scale-110 transition-all border-4 border-slate-900">
          <i className="fas fa-graduation-cap text-xl"></i>
        </button>
      </div>
    </div>
  );
};

export default App;
