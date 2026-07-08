import React, { useState, useEffect } from "react";
import { 
  Shield, 
  BookOpen, 
  ExternalLink, 
  Globe, 
  Award, 
  AlertTriangle, 
  CheckCircle, 
  Code, 
  X, 
  Terminal, 
  Check, 
  FileText,
  UserX,
  Play
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface StandardDefinition {
  id: string;
  shortName: string;
  fullName: string;
  authority: string;
  regulatoryBadge: string;
  citation: string;
  sourceUrl: string;
  scope: string;
  breachTrigger: string;
  logPattern: string;
  remediationCode: string;
  remediationDesc: string;
  checklist: { id: string; label: string }[];
  scenarioId: string;
  scenarioName: string;
}

export const AUDIT_STANDARDS: Record<string, StandardDefinition> = {
  sox: {
    id: "sox",
    shortName: "SOX 404",
    fullName: "Sarbanes-Oxley Act Section 404",
    authority: "U.S. Securities and Exchange Commission (SEC)",
    regulatoryBadge: "SEC / PCAOB",
    citation: "Section 404 of the Sarbanes-Oxley Act of 2002 (15 U.S.C. § 7262)",
    sourceUrl: "https://www.sec.gov/spotlight/sarbanes-oxley.htm",
    scope: "Mandates that public companies maintain rigorous Internal Control over Financial Reporting (ICFR) to prevent unauthorized ledger changes, material accounting errors, fraud, and self-approved transactions.",
    breachTrigger: "A single user session initiates and approves a transaction over the approved high-value limit (Segregation of Duties bypass). This bypass creates a direct channel for asset diversion and falsified accounting logs.",
    logPattern: `log_id,timestamp,user_id,action,resource,amount_usd,approval_required
LOG-203,13:40:15,U_M401,Initiate,swift_gateway,1250000,Yes
LOG-204,13:44:02,U_M401,Approve,swift_gateway,1250000,No  <-- Breach! Initiator (U_M401) is identical to Approver`,
    remediationCode: `// Enforce separation of duties in money transfer backend routing
function checkSegregationOfDuties(tx) {
  if (tx.amountUsd >= 100000) {
    if (tx.initiator_id === tx.approver_id) {
      throw new Error("SOX-404-SOD: Initiator cannot self-approve high-value transactions.");
    }
  }
  return true;
}`,
    remediationDesc: "Configure database schema constraints or API middleware validating that the database field 'initiator_id' does not equal the approving session identity for any transfer exceeding your threshold.",
    checklist: [
      { id: "sox_1", label: "Force double-signing multi-party workflows on transfers above custom thresholds" },
      { id: "sox_2", label: "Lock ledger database rows with read-only transaction isolation rules" },
      { id: "sox_3", label: "Perform quarterly segregation-of-duties conflict reports on live active roles" }
    ],
    scenarioId: "sod",
    scenarioName: "02 | SOX 404 SoD Bypass"
  },
  soc2: {
    id: "soc2",
    shortName: "SOC 2 Type II",
    fullName: "AICPA Trust Services Criteria CC6 / CC5",
    authority: "American Institute of Certified Public Accountants (AICPA)",
    regulatoryBadge: "AICPA / CPA Audit",
    citation: "AICPA Trust Services Criteria (TSC) CC6.2, CC6.3, and CC5.1",
    sourceUrl: "https://www.aicpa.org/topic/audit-assurance/audit-and-assurance-services/service-organization-control-soc-reporting",
    scope: "Evaluates operational control effectiveness over extended periods (3-12 months). Evaluates data security, availability, confidentiality, processing integrity, and deprovisioning workflows.",
    breachTrigger: "Active database/application write actions taken by credentials tied to terminated employees. Highlights a critical offboarding directory integration failure and user access modification lag.",
    logPattern: `log_id,timestamp,user_id,role_status,action,resource,session_id
LOG-301,09:15:00,U_M201,Active,Initiate,swift_gateway,SESS-9821
LOG-302,10:15:22,U_I088,Terminated,Write,prod_ledger_db,SESS-4391 <-- Breach! Terminated credential modified DB`,
    remediationCode: `// API route validating active session credentials with HR records
async function authorizeUserSession(userId) {
  const user = await db.users.findUnique({ where: { id: userId } });
  if (!user || user.status === "Terminated" || user.is_revoked) {
    await revokeActiveTokens(userId);
    throw new Error("SOC2-CC6.3: Immediate revocation of terminated user sessions.");
  }
  return true;
}`,
    remediationDesc: "Implement directory webhooks (e.g., Okta/AD to application DB) that automatically purge active OAuth access tokens, revoke API keys, and terminate browser cookies within minutes of an HR status update.",
    checklist: [
      { id: "soc2_1", label: "Automated cron matching production user directories against active HR rosters" },
      { id: "soc2_2", label: "Single-Sign-On (SSO) integration with continuous session re-authentication" },
      { id: "soc2_3", label: "Instant credential expiration rules triggering immediately on offboarding tickets" }
    ],
    scenarioId: "offboarding",
    scenarioName: "03 | SOC 2 IAM Lapse"
  },
  iso27001: {
    id: "iso27001",
    shortName: "ISO/IEC 27001",
    fullName: "ISO/IEC 27001:2022 Annex A.5 & A.8",
    authority: "International Organization for Standardization (ISO)",
    regulatoryBadge: "ISO Certified ISMS",
    citation: "ISO/IEC 27001:2022 Annex A Controls A.5.15, A.8.12, and A.8.20",
    sourceUrl: "https://www.iso.org/standard/27001",
    scope: "Defines international benchmark specifications for structuring a continuous Information Security Management System (ISMS), auditing privilege allocations, access control policies, and risk mitigation models.",
    breachTrigger: "Active API or SSH write access executed by a revoked credentials profile. Directly violates ISO Annex A.5.15 (Access control) and A.5.18 (Access rights adjustment upon employment modification).",
    logPattern: `log_id,timestamp,user_id,action,resource,role_status,ip_address
LOG-302,10:15:22,U_I088,Write,prod_ledger_db,Terminated,10.0.4.150 <-- Breach! Terminated credentials executing SQL`,
    remediationCode: `# Database access security checklist script executing in cron
def audit_database_users():
    active_db_roles = get_postgres_roles()
    active_hr_roster = fetch_hr_employee_ids()
    for db_role in active_db_roles:
        if db_role.is_employee and db_role.id not in active_hr_roster:
            lock_postgres_role(db_role.id)
            dispatch_audit_warning(db_role.id)`,
    remediationDesc: "Maintain a continuous access reconciliation engine that cross-references database credentials with live enterprise directory metadata, isolating non-conforming system keys.",
    checklist: [
      { id: "iso_1", label: "Strict Role-Based Access Control (RBAC) separating Dev, Prod, and Finance layers" },
      { id: "iso_2", label: "Automated email notifications dispatched to Security Operations when anomalies emerge" },
      { id: "iso_3", label: "Multi-Factor Authentication (MFA) fully enforced across all SSH and database interfaces" }
    ],
    scenarioId: "offboarding",
    scenarioName: "03 | SOC 2 IAM Lapse"
  },
  coso: {
    id: "coso",
    shortName: "COSO ERM",
    fullName: "COSO Control Activities Framework",
    authority: "Committee of Sponsoring Organizations of the Treadway Commission",
    regulatoryBadge: "COSO Commission",
    citation: "COSO Internal Control - Integrated Framework Principle 11 & Principle 12",
    sourceUrl: "https://www.coso.org/Pages/default.aspx",
    scope: "Deploys strategic Enterprise Risk Management benchmarks that help organizations govern internal control policies, establish risk appetites, and enforce threshold dual-approvals.",
    breachTrigger: "An actor structures payments (smurfing) into multiple smaller increments just below threshold limits (e.g., three $95,000 wires) in a short period to intentionally avoid triggering secondary double-approvals.",
    logPattern: `log_id,timestamp,user_id,action,amount_usd,session_id
LOG-401,16:00:00,U_SMURF_ACTOR,Initiate,95000,SESS-SMURF-1
LOG-402,16:15:00,U_SMURF_ACTOR,Initiate,95000,SESS-SMURF-2 <-- Breach! Rapid split wire avoiding $100K dual-sign
LOG-403,16:30:00,U_SMURF_ACTOR,Initiate,95000,SESS-SMURF-3`,
    remediationCode: `// sliding window anti-structuring detection algorithm
function detectTransactionStructuring(allTransactions, threshold, windowSeconds) {
  const groups = groupByInitiator(allTransactions);
  for (const [userId, txs] of Object.entries(groups)) {
    const sorted = txs.sort((a, b) => a.timestamp - b.timestamp);
    for (let i = 0; i < sorted.length; i++) {
      let cumulativeSum = sorted[i].amount;
      const windowStart = sorted[i].timestamp;
      for (let j = i + 1; j < sorted.length; j++) {
        if (sorted[j].timestamp - windowStart <= windowSeconds) {
          cumulativeSum += sorted[j].amount;
          if (cumulativeSum >= threshold && sorted[i].amount < threshold) {
            triggerStructuringAlert(userId, cumulativeSum);
          }
        }
      }
    }
  }
}`,
    remediationDesc: "Configure rolling sliding-window telemetry queries (e.g., in Apache Flink or PostgreSQL aggregations) that calculate total wire amounts per user over a 60-minute window, raising alert flags on structured bursts.",
    checklist: [
      { id: "coso_1", label: "Dynamic sliding-window calculations running on all outgoing wire volumes" },
      { id: "coso_2", label: "Step-up push notification or biometric MFA for transaction aggregate increases" },
      { id: "coso_3", label: "Escrow holding periods for transfers exceeding custom enterprise risk levels" }
    ],
    scenarioId: "structuring",
    scenarioName: "04 | COSO Smurfing Risk"
  },
  nist: {
    id: "nist",
    shortName: "NIST CSF 2.0",
    fullName: "NIST Cybersecurity Framework PR.AC & DE.AE",
    authority: "U.S. National Institute of Standards & Technology",
    regulatoryBadge: "NIST Gov US",
    citation: "NIST CSF v2.0 Controls PR.AC-4 (Access Control) and DE.AE-1 (Anomaly Detection)",
    sourceUrl: "https://www.nist.gov/cyberframework",
    scope: "Mandates that organizations establish continuous monitoring telemetry, parse event logs in real-time, detect unmonitored anomalies, and restrict access permissions to authorized contexts.",
    breachTrigger: "Active read or write operations occurring during unapproved hours (e.g., midnight to 6 AM) without security escalations, or continuous database access logs going entirely unmonitored.",
    logPattern: `log_id,timestamp,user_id,action,resource,ip_address
LOG-991,2026-07-06T23:54:12,U_E999,Modify,prod_ledger_db,192.168.1.150 <-- Off-Hours anomaly without escalation`,
    remediationCode: `// Express Security Middleware verifying authorized business-hour windows
function verifyAccessContext(req, res, next) {
  const currentHour = new Date().getHours();
  const OFF_HOURS_START = 18; // 6 PM
  const OFF_HOURS_END = 8;   // 8 AM
  
  if (currentHour >= OFF_HOURS_START || currentHour < OFF_HOURS_END) {
    if (!req.headers['x-step-up-verified']) {
      return res.status(403).json({
        error: "NIST-DE.AE-1: Out-of-hours write operations require step-up FIDO2 authorization."
      });
    }
  }
  next();
}`,
    remediationDesc: "Stream application access logs continuously to a secure, immutable Write-Once SIEM platform (like AWS S3 Object Lock or Google Cloud Storage WORM bucket) with immediate Slack/PagerDuty routing on out-of-bounds metrics.",
    checklist: [
      { id: "nist_1", label: "Centralized logging streaming with encrypted TLS handshakes" },
      { id: "nist_2", label: "Out-of-bounds behavioral patterns flagged via dynamic heuristics" },
      { id: "nist_3", label: "Immutable tamper-proof retention configured for at least 12 months" }
    ],
    scenarioId: "standard",
    scenarioName: "01 | Baseline Ledger"
  },
  gdpr: {
    id: "gdpr",
    shortName: "GDPR Article 32",
    fullName: "GDPR Article 32 (Security of Processing)",
    authority: "European Data Protection Board (EDPB)",
    regulatoryBadge: "EU EDPB / GDPR",
    citation: "General Data Protection Regulation (Regulation (EU) 2016/679) Article 32",
    sourceUrl: "https://gdpr-info.eu/art-32-gdpr/",
    scope: "Ensures technical and organizational measures are implemented to protect user personal data (PII) against unauthorized access, deletion, tampering, or malicious alterations.",
    breachTrigger: "Terminated accounts or unprivileged user profiles querying and editing structures on tables storing sensitive Customer PII records without active encryption checks or access flags.",
    logPattern: `log_id,timestamp,user_id,action,resource,role_status
LOG-302,10:15:22,U_I088,Modify,prod_ledger_db,Terminated  <-- Breach! Terminated profile altering sensitive ledger DB`,
    remediationCode: `// Enforce automatic client-side or envelope field-level encryption for Customer PII
import { encryptField } from './crypto-utils';

function saveCustomerRecord(record) {
  const encryptedPII = {
    ...record,
    social_security_number: encryptField(record.ssn, process.env.PII_ENCRYPTION_KEY),
    email: encryptField(record.email, process.env.PII_ENCRYPTION_KEY)
  };
  return db.customers.save(encryptedPII);
}`,
    remediationDesc: "Configure database column-level encryption keys combined with mandatory fine-grained access policies (FGAC) to isolate sensitive PII tables, validating session scopes for any decryptions.",
    checklist: [
      { id: "gdpr_1", label: "Enforce robust column-level envelope encryption on all PII fields" },
      { id: "gdpr_2", label: "Enable real-time PII database access logs with alerts on export volume bursts" },
      { id: "gdpr_3", label: "Establish automated data-purge workflows conforming to data retention rights" }
    ],
    scenarioId: "offboarding",
    scenarioName: "03 | SOC 2 IAM Lapse"
  }
};

interface AuditStandardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadScenario: (caseId: string) => void;
  accent: {
    bg: string;
    text: string;
    border: string;
    badgeBg: string;
    badgeBorder: string;
    hoverBg: string;
  };
  uiLanguage: string;
}

export function AuditStandardsModal({ isOpen, onClose, onLoadScenario, accent, uiLanguage }: AuditStandardsModalProps) {
  const [activeTab, setActiveTab] = useState<string>("sox");
  const [checklistStates, setChecklistStates] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem("audit_checklist_states");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("audit_checklist_states", JSON.stringify(checklistStates));
  }, [checklistStates]);

  const activeStandard = AUDIT_STANDARDS[activeTab] || AUDIT_STANDARDS.sox;

  // Toggle checklist checkboxes
  const handleToggleChecklist = (id: string) => {
    setChecklistStates(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Reset checklist for active standard
  const handleResetChecklist = () => {
    setChecklistStates(prev => {
      const updated = { ...prev };
      activeStandard.checklist.forEach(item => {
        updated[item.id] = false;
      });
      return updated;
    });
  };

  // Calculate completion percentage
  const getStandardProgress = (std: StandardDefinition) => {
    const total = std.checklist.length;
    const completed = std.checklist.filter(item => checklistStates[item.id]).length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const getGlobalCompletedCount = () => {
    return Object.values(checklistStates).filter(Boolean).length;
  };

  const getTotalChecklistCount = () => {
    return Object.values(AUDIT_STANDARDS).reduce((sum, std) => sum + std.checklist.length, 0);
  };

  const activeProgress = getStandardProgress(activeStandard);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 cursor-pointer"
          />

          {/* Modal content body */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed inset-x-4 top-[5%] bottom-[5%] md:left-1/2 md:-translate-x-1/2 md:w-[940px] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col font-sans text-left"
          >
            {/* Modal Header */}
            <div className="px-6 py-4.5 border-b border-zinc-800 bg-zinc-900/90 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl bg-emerald-950 border border-emerald-800/40 text-emerald-400`}>
                  <BookOpen className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                    {uiLanguage === "zh" ? "📚 国际 IT 审计标准与监管控制库" : "📚 IT Audit Standards & Regulatory Controls Center"}
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800/30">
                      Citations Reference v2.5
                    </span>
                  </h3>
                  <p className="text-[10.5px] text-zinc-400 mt-0.5 leading-normal">
                    {uiLanguage === "zh" 
                      ? "将系统日志威胁特征与美国 SEC、AICPA、ISO 权威监管框架官方来源进行映射。" 
                      : "Map log anomalies to formal authorities (SEC, AICPA, ISO) with direct testing protocols."}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-zinc-500 hover:text-zinc-300 p-1.5 rounded-lg hover:bg-zinc-800 transition-all font-mono text-xs flex items-center gap-1 cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>{uiLanguage === "zh" ? "关闭" : "Close"}</span>
              </button>
            </div>

            {/* Split layout: Sidebar left, detail panel right */}
            <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-10 divide-y md:divide-y-0 md:divide-x divide-zinc-800">
              
              {/* Sidebar Navigation (3/10 columns) */}
              <div className="md:col-span-3 p-4 bg-zinc-900/20 overflow-y-auto space-y-4">
                <div className="space-y-1">
                  <span className="text-[9.5px] font-bold text-zinc-500 uppercase tracking-widest block px-1.5 mb-2">
                    {uiLanguage === "zh" ? "合规控制框架" : "Compliance Frameworks"}
                  </span>
                  {Object.values(AUDIT_STANDARDS).map(std => {
                    const isActive = activeTab === std.id;
                    const progress = getStandardProgress(std);
                    return (
                      <button
                        key={std.id}
                        onClick={() => setActiveTab(std.id)}
                        className={`w-full p-3 rounded-xl text-left flex flex-col justify-between gap-1.5 transition-all cursor-pointer relative overflow-hidden select-none ${
                          isActive
                            ? `${accent.bg} text-white shadow-lg`
                            : "bg-zinc-900/30 hover:bg-zinc-900/70 text-zinc-400 hover:text-zinc-200 border border-zinc-900/60"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold leading-none truncate">{std.fullName}</h4>
                            <span className={`text-[9.5px] font-mono leading-none mt-1 block ${isActive ? "text-white/80" : "text-zinc-500"}`}>
                              {std.shortName}
                            </span>
                          </div>
                          <span className={`text-[8.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                            isActive ? "bg-white/10 border border-white/20" : "bg-zinc-900 border border-zinc-800"
                          }`}>
                            {std.regulatoryBadge.split(" / ")[0]}
                          </span>
                        </div>
                        {/* Progress bar inside sidebar item */}
                        <div className="w-full space-y-1 mt-1">
                          <div className="flex justify-between items-center text-[8.5px]">
                            <span className={isActive ? "text-white/70" : "text-zinc-500"}>Readiness Status</span>
                            <span className={`font-mono font-bold ${isActive ? "text-white" : "text-zinc-400"}`}>
                              {progress === 100 ? "AUDIT READY ✓" : `${progress}%`}
                            </span>
                          </div>
                          <div className="w-full bg-black/40 h-1 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-300 ${progress === 100 ? "bg-emerald-400" : (isActive ? "bg-white" : "bg-zinc-600")}`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Overall Score Box */}
                <div className="p-3.5 bg-zinc-900/60 border border-zinc-800 rounded-xl text-left space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400">
                    <Award className="h-3.5 w-3.5 text-emerald-400" />
                    <span>OVERALL AUDIT SCORE</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-xl font-mono font-black text-emerald-400">
                      {Math.round((getGlobalCompletedCount() / (getTotalChecklistCount() || 1)) * 100)}%
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {getGlobalCompletedCount()} of {getTotalChecklistCount()} Controls
                    </span>
                  </div>
                  <p className="text-[9px] text-zinc-400 leading-normal">
                    Toggle readiness checkpoints on the right side to track and document compliance status over your mock infrastructure.
                  </p>
                </div>
              </div>

              {/* Detail Panel Right (7/10 columns) */}
              <div className="md:col-span-7 p-6 overflow-y-auto space-y-5 flex flex-col justify-between">
                
                {/* Standard Title Block */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-900/40 px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                      {activeStandard.authority}
                    </span>
                    <span className="text-[9px] font-mono font-bold text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                      {activeStandard.regulatoryBadge}
                    </span>
                  </div>
                  
                  <h4 className="text-md font-black text-zinc-100 tracking-tight flex items-center gap-2">
                    <Shield className="h-5 w-5 text-emerald-500 shrink-0" />
                    {activeStandard.fullName} ({activeStandard.shortName})
                  </h4>

                  <div className="flex items-start gap-1.5 text-xs text-zinc-400">
                    <Globe className="h-3.5 w-3.5 mt-0.5 text-zinc-500 shrink-0" />
                    <div className="leading-normal font-medium">
                      <strong>Official Citation Source:</strong>{" "}
                      <a 
                        href={activeStandard.sourceUrl} 
                        target="_blank" 
                        referrerPolicy="no-referrer"
                        className="text-emerald-400 hover:underline inline-flex items-center gap-0.5 font-mono"
                      >
                        {activeStandard.citation}
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Audit Objective */}
                <div className="p-3.5 bg-zinc-900/50 rounded-xl border border-zinc-800 space-y-1">
                  <span className="text-[9.5px] font-extrabold text-zinc-500 uppercase tracking-widest block">
                    1. Regulatory Audit Objective
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                    {activeStandard.scope}
                  </p>
                </div>

                {/* Violation Log Signature & Code Snippet Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                  {/* Left: Log pattern breach */}
                  <div className="space-y-1.5 text-left">
                    <span className="text-[9.5px] font-extrabold text-red-400 uppercase tracking-widest block flex items-center gap-1">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      2. Database Log Breach Event Signature
                    </span>
                    <p className="text-[10px] text-zinc-400 leading-relaxed">
                      {activeStandard.breachTrigger}
                    </p>
                    <div className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-900 font-mono text-[9.5px] text-zinc-300 leading-relaxed overflow-x-auto select-all max-h-[120px]">
                      <span className="text-zinc-500 block border-b border-zinc-900 pb-1 mb-1">RAW TRANSACTION STREAM:</span>
                      {activeStandard.logPattern}
                    </div>
                  </div>

                  {/* Right: Code remediation */}
                  <div className="space-y-1.5 text-left">
                    <span className="text-[9.5px] font-extrabold text-emerald-400 uppercase tracking-widest block flex items-center gap-1">
                      <Code className="h-3.5 w-3.5" />
                      3. Production Remediation Protocol
                    </span>
                    <p className="text-[10px] text-zinc-400 leading-relaxed">
                      {activeStandard.remediationDesc}
                    </p>
                    <div className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-900 font-mono text-[9px] text-emerald-400 leading-relaxed overflow-x-auto max-h-[120px]">
                      <span className="text-zinc-500 block border-b border-zinc-900 pb-1 mb-1">API MIDDLEWARE SANITY-CHECK:</span>
                      {activeStandard.remediationCode}
                    </div>
                  </div>
                </div>

                {/* Interactive Controls Checklist */}
                <div className="p-4 bg-zinc-950/70 border border-zinc-900 rounded-xl text-left space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-emerald-400" />
                      4. Continuous Compliance Audit Controls Checklist
                    </span>
                    <button 
                      onClick={handleResetChecklist}
                      className="text-[9px] font-bold text-zinc-500 hover:text-zinc-300 hover:underline cursor-pointer"
                    >
                      Reset Standard Checklist
                    </button>
                  </div>

                  <div className="space-y-2">
                    {activeStandard.checklist.map((item) => {
                      const isChecked = checklistStates[item.id] || false;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleToggleChecklist(item.id)}
                          className={`w-full p-2.5 rounded-lg border text-left text-xs flex items-center justify-between transition-all gap-3 cursor-pointer select-none ${
                            isChecked
                              ? "bg-emerald-950/20 border-emerald-800/40 text-emerald-300"
                              : "bg-zinc-900/30 border-zinc-850 hover:border-zinc-800 text-zinc-300 hover:bg-zinc-900/60"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className={`w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                              isChecked ? "bg-emerald-500 border-emerald-400 text-zinc-950" : "border-zinc-700 bg-zinc-950"
                            }`}>
                              {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                            <span className={isChecked ? "line-through text-zinc-400 font-medium" : "font-sans"}>{item.label}</span>
                          </span>
                          <span className={`text-[8.5px] px-1.5 py-0.5 rounded font-mono font-bold uppercase ${
                            isChecked ? "bg-emerald-950 text-emerald-400 border border-emerald-800/20" : "bg-zinc-900 text-zinc-500 border border-zinc-850"
                          }`}>
                            {isChecked ? "COMPLIANT" : "AT RISK"}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Checklist progress bar */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex-1 bg-zinc-900 h-2 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${activeProgress === 100 ? "bg-emerald-400" : "bg-emerald-600"}`}
                        style={{ width: `${activeProgress}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-zinc-400 shrink-0 select-none">
                      {activeProgress}% Readiness
                    </span>
                  </div>
                </div>

                {/* Sandbox lab trigger Call to Action */}
                <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-emerald-900/30 rounded-xl p-4.5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="space-y-1 text-center sm:text-left">
                    <span className="text-[8px] font-black text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/30 uppercase tracking-widest font-mono">
                      Continuous Auditing Lab
                    </span>
                    <h5 className="text-xs font-bold text-zinc-100">
                      Sandbox Simulation Lab: {activeStandard.scenarioName}
                    </h5>
                    <p className="text-[10px] text-zinc-400 max-w-md leading-normal">
                      Instantly inject live transaction trail datasets violating {activeStandard.shortName} and trigger continuous AI-driven security scans.
                    </p>
                  </div>
                  
                  <button
                    onClick={() => {
                      onLoadScenario(activeStandard.scenarioId);
                    }}
                    className={`px-5 py-3 rounded-lg ${accent.bg} ${accent.hoverBg} text-white text-xs font-bold shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-2 shrink-0`}
                  >
                    <Play className="h-3.5 w-3.5 fill-white" />
                    <span>Run Interactive Lab</span>
                  </button>
                </div>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
