import React, { useState } from "react";
import { Copy, Check, Terminal, FileText, BookOpen } from "lucide-react";
import { TranslationDict } from "../localization";

interface LocalPythonGuideProps {
  appPyContent: string;
  csvContent: string;
  t?: TranslationDict;
}

export const LocalPythonGuide: React.FC<LocalPythonGuideProps> = ({ appPyContent, csvContent, t }) => {
  const [copiedAppPy, setCopiedAppPy] = useState(false);
  const [copiedCsv, setCopiedCsv] = useState(false);
  const [copiedTerminal, setCopiedTerminal] = useState(false);

  const handleCopy = (text: string, setter: (val: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  const terminalCommands = `# Step 1: Create a clean workspace directory
mkdir fintech-audit-scanner
cd fintech-audit-scanner

# Step 2: Create a Python virtual environment to isolate dependencies
python -m venv venv

# Step 3: Activate the virtual environment
# On macOS or Linux:
source venv/bin/activate
# On Windows (Command Prompt):
venv\\Scripts\\activate
# On Windows (PowerShell):
.\\venv\\Scripts\\Activate.ps1

# Step 4: Install the necessary enterprise packages
pip install streamlit pandas google-generativeai openpyxl

# Step 5: Run your continuous IT controls auditor dashboard!
streamlit run app.py`;

  return (
    <div className="space-y-8 text-zinc-300" id="local-setup-guide">
      <div className="bg-emerald-950/20 border border-emerald-900/50 rounded-xl p-6 mb-4">
        <h3 className="text-lg font-semibold text-emerald-400 flex items-center gap-2 mb-2">
          <BookOpen className="h-5 w-5 text-emerald-400" />
          {t ? t.navGuide : "Python Guide & Audit Manual"}
        </h3>
        <p className="text-sm text-emerald-300/90 leading-relaxed">
          {t && t.languageLabel.includes("显示") ? (
            <span>本指南提供可复制的文件、终端部署指令和合规日志审计框架，用于检测<strong>职责分离 (SoD)</strong>和<strong>已停用用户未及时销户</strong>等内部控制缺陷。</span>
          ) : (
            <span>This guide provides copy-pasteable files, terminal deployment instructions, and compliance logs auditing frameworks to inspect internal control breaches like <strong>Separation-of-Duties (SoD)</strong> and <strong>IAM deprovisioning failure</strong>.</span>
          )}
        </p>
      </div>

      {/* Grid for Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Terminal setup card */}
        <div className="lg:col-span-1 glass-panel rounded-xl shadow-xl overflow-hidden flex flex-col">
          <div className="bg-zinc-950 px-4 py-3 text-zinc-100 flex items-center justify-between">
            <span className="text-xs font-mono font-medium flex items-center gap-1.5">
              <Terminal className="h-4.5 w-4.5 text-emerald-400" />
              Terminal Setup Console
            </span>
            <button
              onClick={() => handleCopy(terminalCommands, setCopiedTerminal)}
              className="p-1 hover:bg-zinc-800 rounded transition-colors text-zinc-400 hover:text-white"
              title="Copy terminal commands"
            >
              {copiedTerminal ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between bg-zinc-950/80 font-mono text-xs text-zinc-300 leading-relaxed">
            <pre className="overflow-x-auto whitespace-pre-wrap max-h-96">{terminalCommands}</pre>
            <div className="mt-4 pt-3 border-t border-zinc-900 text-[10px] text-zinc-500">
              * Note: Ensure python 3.9+ is installed and configured in your shell path.
            </div>
          </div>
        </div>

        {/* Banking logs csv card */}
        <div className="lg:col-span-2 glass-panel rounded-xl shadow-xl overflow-hidden flex flex-col">
          <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-200 flex items-center gap-1.5">
              <FileText className="h-4.5 w-4.5 text-emerald-400" />
              banking_logs.csv (Target Exception Dataset)
            </span>
            <button
              onClick={() => handleCopy(csvContent, setCopiedCsv)}
              className="p-1 hover:bg-zinc-800 rounded transition-colors text-zinc-400 hover:text-zinc-100"
              title="Copy CSV content"
            >
              {copiedCsv ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <div className="p-4 flex-1 bg-zinc-900/40 font-mono text-[11px] text-zinc-300 overflow-x-auto max-h-96">
            <pre className="whitespace-pre">{csvContent}</pre>
          </div>
          <div className="bg-emerald-950/20 border-t border-emerald-900/40 px-4 py-3 text-xs text-emerald-300 leading-relaxed">
            💡 <strong>Audit Highlight:</strong> Notice how <code>U_I088</code> has modified <code>prod_ledger_db</code> after their role is marked as <strong>Terminated</strong> (LOG-102), and how <code>U_M401</code> initiates AND approves the 1.25M transfer in <code>LOG-105</code> & <code>LOG-106</code>.
          </div>
        </div>
      </div>

      {/* Streamlit Python Script */}
      <div className="glass-panel rounded-xl shadow-xl overflow-hidden" id="app-py-code">
        <div className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex items-center justify-between text-zinc-100">
          <div>
            <h4 className="text-sm font-semibold">app.py (Full Python Streamlit Source Script)</h4>
            <p className="text-xs text-zinc-400 mt-1">Ready-to-run enterprise auditing core utilizing Pandas and google-generativeai</p>
          </div>
          <button
            onClick={() => handleCopy(appPyContent, setCopiedAppPy)}
            className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white text-xs font-medium rounded-lg border border-zinc-700 transition-all"
          >
            {copiedAppPy ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Source Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Full Script
              </>
            )}
          </button>
        </div>
        <div className="bg-zinc-950/80 p-4 overflow-x-auto text-xs text-zinc-300 font-mono leading-relaxed max-h-[500px]">
          <pre>{appPyContent}</pre>
        </div>
      </div>

      {/* Enterprise Security Audit Walkthrough Documentation */}
      <div className="glass-panel rounded-xl shadow-xl p-6 space-y-6" id="review-guide">
        <h3 className="text-lg font-semibold text-zinc-100 border-b border-zinc-800 pb-3 flex items-center gap-2">
          🛡️ Enterprise IT Audit Manual: How to Review Generated Security Logs
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-4">
            <h4 className="font-semibold text-zinc-100 flex items-center gap-1.5 text-emerald-400">
              <span className="flex items-center justify-center w-5 h-5 bg-emerald-950 text-emerald-400 border border-emerald-800/40 rounded-full text-xs font-bold">1</span>
              Enforcing Separation-of-Duties (SoD)
            </h4>
            <p className="text-zinc-300 leading-relaxed text-xs">
              <strong>Risk Context:</strong> Fraud or severe system errors can occur if a single person has rights to initiate, edit, and subsequently authorize/approve critical events. This dual-control requirement is a cornerstone of <strong>SOX Section 404 (Internal Financial Controls)</strong> and <strong>Basel III Operational Risk Guidelines</strong>.
            </p>
            <div className="bg-zinc-900/60 border-l-4 border-zinc-700 p-3 text-xs font-mono text-zinc-400">
              Audit Rule: Reconcile rows sharing identical [user_id] and [session_id] / [ip_address] where [action] is 'Initiate' and 'Approve' on high-value resources. Flag any transactions where amount &gt; $100,000 without independent approval authorization.
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-zinc-100 flex items-center gap-1.5 text-red-400">
              <span className="flex items-center justify-center w-5 h-5 bg-red-950 text-red-400 border border-red-800/40 rounded-full text-xs font-bold">2</span>
              Verifying Employee Deprovisioning
            </h4>
            <p className="text-zinc-300 leading-relaxed text-xs">
              <strong>Risk Context:</strong> Active credentials belonging to offboarded, terminated, or transferred users are highly attractive vectors for rogue actors. Failing to immediately revoke directory permissions breaches <strong>SOC2 Common Criteria 6.3 (Access Revocation)</strong> and <strong>ISO 27001 Annex A.9</strong>.
            </p>
            <div className="bg-zinc-900/60 border-l-4 border-zinc-700 p-3 text-xs font-mono text-zinc-400">
              Audit Rule: Execute an outer join between your Active Directory deprovisioning file and the active logs. Identify instances where [role_status] is 'Terminated' or 'Inactive' while [action] represents elevated tasks ('Write', 'Modify', 'Alter') on production systems.
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-lg p-5">
          <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">💡 Audit Investigation Pipeline (For IS Majors)</h4>
          <ol className="list-decimal list-inside text-xs space-y-2 leading-relaxed text-zinc-300">
            <li><strong>Data Ingestion:</strong> Compile security gateway trails in raw CSV/JSON format.</li>
            <li><strong>Reconciliation:</strong> Group entries by IP addresses, session keys, or device fingerprinting.</li>
            <li><strong>Cognitive Scanning:</strong> Feed the structured trails into a large reasoning model (like Gemini) using strong prompt instructions and strict JSON Schemas to ensure outputs map directly back to framework controls.</li>
            <li><strong>Automated Isolation (Mitigation):</strong> Implement automated webhooks to temporarily quarantine credentials or isolate endpoints (e.g. revoking OAuth tokens, freezing Active Directory accounts) while auditing is executed.</li>
          </ol>
        </div>
      </div>
    </div>
  );
};
