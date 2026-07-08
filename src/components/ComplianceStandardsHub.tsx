import React, { useState } from "react";
import { 
  Shield, 
  BookOpen, 
  CheckCircle, 
  HelpCircle, 
  FileCheck, 
  Search, 
  Compass, 
  Layers,
  Award,
  AlertTriangle,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export interface FrameworkInfo {
  id: string;
  shortName: string;
  fullName: string;
  authority: string;
  scope: string;
  coreObjective: string;
  violationContext: string;
  auditorTip: string;
  evidenceNeeded: string[];
}

export const FRAMEWORK_EXPLANATIONS: Record<string, FrameworkInfo> = {
  "SOX Section 404": {
    id: "sox",
    shortName: "SOX 404",
    fullName: "Sarbanes-Oxley Act Section 404",
    authority: "U.S. Securities and Exchange Commission (SEC)",
    scope: "Financial Reporting Integrity & ICFR (Internal Control over Financial Reporting)",
    coreObjective: "Mandates that public companies design, maintain, and test adequate internal controls to prevent material financial misstatement, fraud, and unauthorized ledger modifications.",
    violationContext: "When a single identity initiates and subsequently approves a high-value transaction, or has unchecked admin privilege to override dual-custody limits, it violates Segregation of Duties (SoD) under Section 404. This allows unmonitored alterations of financial logs.",
    auditorTip: "IT Auditors will look for dual-authorization system logs, segregation-of-duty matrix sheets, and database-level constraint configurations that prevent self-approval.",
    evidenceNeeded: [
      "Dynamic segregation-of-duties conflict reports",
      "WORM (Write Once Read Many) transaction history log signatures",
      "Formally documented and approved System access modification requests"
    ]
  },
  "SOC 2 Type II": {
    id: "soc2",
    shortName: "SOC 2 Type II",
    fullName: "AICPA Trust Services Criteria (TSC)",
    authority: "American Institute of Certified Public Accountants (AICPA)",
    scope: "Security, Confidentiality, Processing Integrity, Availability, and Privacy",
    coreObjective: "Evaluates whether systems and controls are robustly operational over an extended period (typically 3-12 months) to safeguard customer data and processing correctness.",
    violationContext: "Maintaining active developer keys or login credentials for terminated employees directly breaches TSC CC6.2 (User Credentials Management) and CC6.3 (Access Modification). Additionally, lack of real-time monitoring breaches CC5.1 (Risk Assessment/System Monitoring).",
    auditorTip: "An auditor will cross-reference the HR termination roster against active user tokens, database logins, and IAM memberships at specific timestamps.",
    evidenceNeeded: [
      "Automated offboarding ticket logs showing immediate session revocation",
      "IAM continuous configuration compliance reports",
      "Quarterly access re-attestation reviews signed by system owners"
    ]
  },
  "ISO 27001": {
    id: "iso27001",
    shortName: "ISO/IEC 27001",
    fullName: "Information Security Management System (ISMS)",
    authority: "International Organization for Standardization (ISO)",
    scope: "Global Information Assets Risk Management Framework",
    coreObjective: "Defines requirements for establishing, implementing, maintaining, and continually improving a systematic information security management system.",
    violationContext: "Terminated employees holding active access is a critical failure of Annex A.9.2.4 (Management of privileged access rights) and A.9.2.6 (Removal or adjustment of access rights). System accounts must have access revoked or adjusted on employment termination.",
    auditorTip: "Auditors check if there is a documented link between HR systems and the automated directory service sync (e.g., Okta/Active Directory webhooks).",
    evidenceNeeded: [
      "Documented Access Control Policy",
      "Evidence of security incident alerting configurations",
      "Active-to-terminated user matching query scripts & results"
    ]
  },
  "COSO Framework": {
    id: "coso",
    shortName: "COSO",
    fullName: "COSO Internal Control Integrated Framework",
    authority: "Committee of Sponsoring Organizations of the Treadway Commission",
    scope: "Enterprise Risk Management (ERM) and Internal Control Guidelines",
    coreObjective: "Provides a benchmark for establishing corporate governance, ethical baselines, and control activities that mitigate operational and financial risks.",
    violationContext: "Failing to step-up authentication or enforce physical/biometric MFA during high-value ledger operations violates the COSO 'Control Activities' principle, which requires robust physical/technological controls to protect critical organizational resources.",
    auditorTip: "Auditors look for business-driven risk threshold matrices showing step-up requirements for transfers exceeding high values.",
    evidenceNeeded: [
      "Hardware MFA enrollment metrics and enforcement rules",
      "System architecture charts outlining holding/escrow/quarantine periods",
      "Executive sign-off on risk tolerance thresholds"
    ]
  },
  "NIST CSF": {
    id: "nist",
    shortName: "NIST CSF",
    fullName: "National Institute of Standards and Technology Cybersecurity Framework",
    authority: "United States Department of Commerce",
    scope: "Critical Infrastructure Cyber-Defense & Risk Assessment",
    coreObjective: "A voluntary framework consisting of standards, guidelines, and practices to promote the protection of critical infrastructure and identify continuous anomalous activity.",
    violationContext: "Operating systems with zero active SIEM monitoring, silent developer API keys, or lack of log anomaly pattern alerts directly violates NIST CSF functions 'Detect' (DE.AE-1: Anomalies are detected and impact is understood) and 'Protect' (PR.AC-1: Access permissions are managed).",
    auditorTip: "Auditors will request your SIEM collection settings, log streaming retention rules, and evidence of automated anomaly response testing.",
    evidenceNeeded: [
      "Log ingestion configuration scripts from application server to SIEM",
      "Incident Response Playbook dry-run results",
      "Vulnerability alert log records and response timestamps"
    ]
  }
};

// Helper function to safely match fuzzy compliance strings back to our standards
export function getFrameworkInfo(frameworkStr: string): FrameworkInfo | null {
  const normalized = (frameworkStr || "").toLowerCase();
  if (normalized.includes("sox") || normalized.includes("sarbanes")) {
    return FRAMEWORK_EXPLANATIONS["SOX Section 404"];
  }
  if (normalized.includes("soc") || normalized.includes("tsc")) {
    return FRAMEWORK_EXPLANATIONS["SOC 2 Type II"];
  }
  if (normalized.includes("iso")) {
    return FRAMEWORK_EXPLANATIONS["ISO 27001"];
  }
  if (normalized.includes("coso")) {
    return FRAMEWORK_EXPLANATIONS["COSO Framework"];
  }
  if (normalized.includes("nist")) {
    return FRAMEWORK_EXPLANATIONS["NIST CSF"];
  }
  return null;
}

interface ComplianceStandardsHubProps {
  accent: {
    text: string;
    bg: string;
    border: string;
    borderLine: string;
    badgeBg: string;
    badgeBorder: string;
  };
  uiLanguage: string;
}

export function ComplianceStandardsHub({ accent, uiLanguage }: ComplianceStandardsHubProps) {
  const [activeId, setActiveId] = useState<string>("sox");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const frameworks = Object.values(FRAMEWORK_EXPLANATIONS);

  const filteredFrameworks = frameworks.filter(fw => 
    fw.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    fw.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    fw.scope.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedFw = frameworks.find(f => f.id === activeId) || frameworks[0];

  const faqs = [
    {
      q: uiLanguage === "zh" ? "什么是“职责分离”(SoD) 审计，为什么它在 IT 审计中至关重要？" : "What is 'Segregation of Duties' (SoD) and why is it vital in IT auditing?",
      a: uiLanguage === "zh" 
        ? "职责分离是指将关键财务或技术步骤分配给不同的人。例如，同一个账号决不能既提出交易、又批准交易。它是防范财务舞弊和误操作的第一道技术防线。"
        : "SoD ensures that no single individual has control over all phases of a business transaction. For instance, the same developer who writes code should not unilaterally deploy it, and the initiator of a payment must not be the approver. It is the bedrock of corporate fraud prevention."
    },
    {
      q: uiLanguage === "zh" ? "IT 审计员在看代码和系统时在寻找什么？" : "What do IT auditors actually look for in code and systems?",
      a: uiLanguage === "zh"
        ? "他们不仅查看代码逻辑，还重点看“事实链条”(Chain of Evidence)：如不可更改的 WORM 日志、全时监控、以及自动关联机制。如果数据库约束能强制 SoD，审计通过率将显著增加。"
        : "Auditors seek a 'Chain of Evidence'—immutable database logs (WORM storage), automated directory syncing with HR records, and structural constraints written directly into DB schemas that prevent security parameters from being easily bypassed by software users."
    },
    {
      q: uiLanguage === "zh" ? "在简历(CV)上如何展示该项目的“震颤编码”(Vibecoding)和 IT 审计实力？" : "How should I describe this project on my CV to demonstrate IT auditing and vibecoding skills?",
      a: uiLanguage === "zh"
        ? "您可以强调您利用 AI 建立了一个“实时日志异常连续审计检测平台”，并设计了安全代理将日志异常自动映射到 SOC 2, SOX 404, ISO 27001 等具体标准上，同时提供了一键式的系统加固和 SSH 模拟修复通道。"
        : "Explain that you designed a 'Continuous Audit Logs Scanner & Security Playbook Co-pilot'. Highlight how the application maps system activity logs directly to SOX 404, SOC 2, and ISO 27001 control objectives, providing interactive automated remediation workflows (like dispatching secure SMTP mitigation alerts and executing Active Directory isolation scripts)."
    }
  ];

  return (
    <div className="glass-panel rounded-xl border border-zinc-800 shadow-xl overflow-hidden mt-6 text-left" id="compliance-standards-hub">
      <div className="px-5 py-4 border-b border-zinc-800/80 bg-zinc-900/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-lg ${accent.bg} text-white`}>
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-100 uppercase tracking-wider">
              {uiLanguage === "zh" ? "📖 国际 IT 审计控制标准知识库 & 映射矩阵" : "📖 IT Audit Controls Knowledge Hub & Mapping"}
            </h3>
            <p className="text-[10px] text-zinc-400 mt-0.5 leading-normal">
              {uiLanguage === "zh" ? "将底层日志异常、凭证威胁映射到顶级安全框架 (SOX 404 / SOC 2 / ISO 27001)" : "Translate low-level transaction logs and credential anomalies to professional regulatory frameworks."}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-zinc-800/60">
        {/* Navigation panel */}
        <div className="p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={uiLanguage === "zh" ? "搜索标准 (SOX, SOC 2...)" : "Filter standards..."}
              className="w-full text-xs sidebar-input border-zinc-800 bg-zinc-950 rounded-lg pl-9 pr-4 py-2 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            {filteredFrameworks.map(fw => (
              <button
                key={fw.id}
                onClick={() => setActiveId(fw.id)}
                className={`w-full p-3 rounded-lg text-left flex items-start gap-2.5 transition-all ${
                  activeId === fw.id
                    ? `${accent.bg} text-white font-semibold shadow-md`
                    : "hover:bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Layers className={`h-4.5 w-4.5 mt-0.5 shrink-0 ${activeId === fw.id ? "text-white" : "text-zinc-500"}`} />
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-normal truncate">{fw.fullName}</div>
                  <div className={`text-[10px] font-mono leading-none mt-1 ${activeId === fw.id ? "text-white/80" : "text-zinc-500"}`}>{fw.shortName} • {fw.scope.split("&")[0].split("(")[0]}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Quick Stats / Gamified CV Booster info */}
          <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-lg text-left space-y-1.5">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400">
              <Award className="h-3.5 w-3.5 text-emerald-400" />
              <span>Resume Placement Value</span>
            </div>
            <p className="text-[9.5px] text-zinc-400 leading-normal">
              {uiLanguage === "zh" 
                ? "💡 提示：在简历中将此项目描述为“集成式实时合规与风险缓释自动化扫描器”，展示您能将不可变系统日志映射到权威合规标准的综合能力。"
                : "💡 Resume Highlight: List this project as an 'Enterprise Log-to-Control Real-Time Audit Mapper' to prove you understand both backend engineering and high-level corporate security governance."}
            </p>
          </div>
        </div>

        {/* Detailed Explanation Column */}
        <div className="lg:col-span-2 p-5 space-y-5">
          <div className="space-y-2">
            <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded border tracking-wide uppercase ${accent.badgeBg} ${accent.badgeBorder} ${accent.text}`}>
              {selectedFw.authority}
            </span>
            <h4 className="text-md font-extrabold text-zinc-100 flex items-center gap-1.5">
              <Compass className={`h-4.5 w-4.5 ${accent.text}`} />
              {selectedFw.fullName} ({selectedFw.shortName})
            </h4>
            <p className="text-xs font-mono text-zinc-500">
              <strong>Control Scope:</strong> {selectedFw.scope}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 bg-zinc-950/50 rounded-lg border border-zinc-850 space-y-1.5 text-left">
              <span className="text-[9.5px] font-bold text-zinc-500 uppercase tracking-wider block">
                Target Control Objective
              </span>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {selectedFw.coreObjective}
              </p>
            </div>

            <div className="p-3.5 bg-red-950/20 rounded-lg border border-red-900/20 space-y-1.5 text-left">
              <span className="text-[9.5px] font-bold text-red-400 uppercase tracking-wider block flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" />
                How Logs Trigger a Breach
              </span>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {selectedFw.violationContext}
              </p>
            </div>
          </div>

          <div className="p-3.5 bg-emerald-950/25 border border-emerald-900/30 rounded-lg space-y-2 text-left">
            <span className="text-[9.5px] font-bold text-emerald-400 uppercase tracking-wider block">
              💡 Professional Audit Tip (For CV Interviews)
            </span>
            <p className="text-xs text-zinc-300 leading-relaxed font-sans italic">
              "{selectedFw.auditorTip}"
            </p>
          </div>

          <div className="space-y-2.5 text-left">
            <span className="text-[9.5px] font-bold text-zinc-500 uppercase tracking-wider block flex items-center gap-1.5">
              <FileCheck className="h-3.5 w-3.5 text-emerald-400" />
              Auditor Evidence Requirements (Testing Methods)
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {selectedFw.evidenceNeeded.map((ev, idx) => (
                <div key={idx} className="p-2.5 rounded-md bg-zinc-950 border border-zinc-900 text-[11px] text-zinc-400 flex items-start gap-1.5 leading-normal">
                  <CheckCircle className="h-3.5 w-3.5 mt-0.5 text-emerald-500 shrink-0" />
                  <span>{ev}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick FAQ / Interview Booster */}
          <div className="border-t border-zinc-800/80 pt-4 space-y-3">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
              IT Audit Interview Prep FAQ
            </span>
            <div className="space-y-2">
              {faqs.map((faq, fIdx) => {
                const isOpen = expandedFAQ === fIdx;
                return (
                  <div key={fIdx} className="bg-zinc-950/40 rounded-lg border border-zinc-900 overflow-hidden">
                    <button
                      onClick={() => setExpandedFAQ(isOpen ? null : fIdx)}
                      className="w-full p-3 flex items-center justify-between text-left text-xs font-semibold text-zinc-200 hover:bg-zinc-900/30"
                    >
                      <span className="flex items-center gap-2">
                        <HelpCircle className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                        {faq.q}
                      </span>
                      {isOpen ? <ChevronUp className="h-3.5 w-3.5 text-zinc-500" /> : <ChevronDown className="h-3.5 w-3.5 text-zinc-500" />}
                    </button>
                    {isOpen && (
                      <div className="p-3 border-t border-zinc-900 bg-zinc-950 text-xs text-zinc-400 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
