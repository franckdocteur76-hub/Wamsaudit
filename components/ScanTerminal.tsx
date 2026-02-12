
import React, { useEffect, useRef } from 'react';

interface ScanTerminalProps {
  logs: string[];
}

export const ScanTerminal: React.FC<ScanTerminalProps> = ({ logs }) => {
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-black/80 rounded-lg p-4 h-64 overflow-y-auto border border-slate-700 shadow-inner font-mono text-sm">
      <div className="flex items-center gap-2 mb-3 border-b border-slate-800 pb-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <span className="text-slate-500 text-xs ml-2">OWASP ZAP - Engine Output</span>
      </div>
      <div ref={terminalRef} className="space-y-1">
        {logs.length === 0 ? (
          <span className="text-slate-600 animate-pulse">_ Waiting for engine initialization...</span>
        ) : (
          logs.map((log, i) => (
            <div key={i} className="flex gap-3">
              <span className="text-slate-500 shrink-0">[{new Date().toLocaleTimeString()}]</span>
              <span className={log.includes('ALERT') ? 'text-red-400' : log.includes('DEBUG') ? 'text-blue-400' : 'text-slate-300'}>
                {log}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
