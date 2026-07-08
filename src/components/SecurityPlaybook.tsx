import React, { useState, useMemo } from "react";
import { 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  CheckSquare, 
  Square, 
  Code, 
  Zap, 
  FileText, 
  Download, 
  AlertTriangle,
  Lightbulb,
  ExternalLink
} from "lucide-react";
import { ComplianceViolation } from "../types";

interface SecurityPlaybookProps {
  violations: ComplianceViolation[];
  accent: {
    text: string;
    bg: string;
    border: string;
    borderLine: string;
    badgeBorder: string;
  };
  t: any;
}

export function SecurityPlaybook({ violations, accent, t }: SecurityPlaybookProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});
  const [blueprintGenerated, setBlueprintGenerated] = useState(false);

  // Analyze violations to extract specific categories
  const analysis = useMemo(() => {
    const hasSod = violations.some(v => 
      v.risk_type.toLowerCase().includes("separation") || 
      v.risk_type.toLowerCase().includes("sod") || 
      v.risk_type.toLowerCase().includes("dual")
    );
    const hasTerminated = violations.some(v => 
      v.risk_type.toLowerCase().includes("deactivated") || 
      v.risk_type.toLowerCase().includes("terminated") || 
      v.risk_type.toLowerCase().includes("inactive") ||
      v.risk_type.toLowerCase().includes("employee")
    );
    const hasHighValue = violations.some(v => 
      v.risk_type.toLowerCase().includes("high value") || 
      v.risk_type.toLowerCase().includes("transfer") || 
      v.risk_type.toLowerCase().includes("unapproved") ||
      v.risk_type.toLowerCase().includes("approval")
    );

    return { hasSod, hasTerminated, hasHighValue };
  }, [violations]);

  // Build recommendation guidelines based on analysis
  const recommendations = useMemo(() => {
    const items = [];

    if (analysis.hasSod) {
      items.push({
        id: "sod",
        title: "Enforce Hard Dual-Custodian Enforcement",
        framework: "SOX Section 404 & SOC 2 CC5",
        priority: "CRITICAL",
        summary: "Prevent the initiator of a sensitive financial transaction from ever acting as its approver.",
        steps: [
          "Enforce dual-authorization checks at the API Gateway level to reject any approval request signed by the initiator's ID.",
          "Introduce a strict organization-chart dynamic approval routing tree.",
          "Write approval audit trails to standard secure WORM (Write Once, Read Many) cloud bucket storage."
        ],
        codeSnippet: `// API Gateway assertion inside transaction authorization handler\nexport function validateTransactionApproval(tx: Transaction, user: UserSession): boolean {\n  if (tx.initiator_user_id === user.user_id) {\n    throw new SecurityException(\n      "SoD Violation: Multi-signature transaction initiator cannot approve self-generated records."\n    );\n  }\n  return true;\n}`,
        language: "typescript"
      });
    }

    if (analysis.hasTerminated) {
      items.push({
        id: "terminated",
        title: "Automated Directory Synchronizer Webhooks",
        framework: "ISO 27001 A.9.2 & SOC 2 CC6",
        priority: "CRITICAL",
        summary: "Deactivate active login sessions, OAuth credentials, and developer API keys immediately upon HR status change.",
        steps: [
          "Subscribe application authentication gateways to Okta/AD/GSuite lifecycle termination webhooks.",
          "Configure an automated cron job to sweep active token sessions of users with status changed to inactive/terminated.",
          "Perform hourly credential reconciliation audits between active session stores and employment records."
        ],
        codeSnippet: `# Example script triggered by HR offboarding event webhook\n#!/bin/bash\nUSER_ID=$1\n\necho "Revoking all active authorization tokens for terminated user: $USER_ID"\ncurl -X POST https://api.company.com/iam/revoke-session \\\n  -H "Authorization: Bearer $SYSTEM_JWT" \\\n  -H "Content-Type: application/json" \\\n  -d '{"user_id": "'"$USER_ID"'", "revoke_all_sessions": true}'`,
        language: "bash"
      });
    }

    if (analysis.hasHighValue) {
      items.push({
        id: "high_value",
        title: "Ledger-Level Constraints & Hardware MFA Step-Up",
        framework: "COSO Control Environment & PCI-DSS",
        priority: "HIGH",
        summary: "Ensure any transfer exceeding strict business thresholds requires verified approval signatures at the schema layer.",
        steps: [
          "Apply database schema constraints to block transaction execution above limit thresholds if approval status is missing.",
          "Integrate YubiKey or biometric authentication step-up gates for transactions exceeding threshold ceilings.",
          "Implement an escrow/quarantine buffer holding high-value transfers for 2 hours to allow manual compliance intervention."
        ],
        codeSnippet: `-- Schema Assertion at DB level to prevent bypassing software checks\nALTER TABLE banking_transactions\nADD CONSTRAINT chk_approved_high_value\nCHECK (\n  amount_usd < 100000.00 \n  OR (\n    approval_required = TRUE \n    AND approval_status = 'APPROVED' \n    AND approver_signature IS NOT NULL\n  )\n);`,
        language: "sql"
      });
    }

    // Always append a baseline recommendation
    items.push({
      id: "baseline",
      title: "Establish Continuous SIEM Log Auditing",
      framework: "NIST Cybersecurity Framework (CSF)",
      priority: "MEDIUM",
      summary: "Enable real-time behavioral analytics and ingestion to a unified SIEM system.",
      steps: [
        "Enforce structured JSON logging standards for all system modifications and critical monetary transactions.",
        "Set up real-time correlation alerts for high frequency of transaction approvals or logins from unrecognized IP addresses.",
        "Conduct quarterly IAM privilege sweeps to implement a strict principle of least-privilege (LPA)."
      ],
      codeSnippet: `// Standard audit event structured logging format\nlogger.info({\n  event: "transaction_audit_trail_created",\n  timestamp: new Date().toISOString(),\n  actor_id: session.userId,\n  target_resource: "financial_ledger_v2",\n  metadata: {\n    client_ip: request.ip,\n    user_agent: request.headers["user-agent"],\n    action_success: true\n  }\n});`,
      language: "typescript"
    });

    return items;
  }, [analysis]);

  // Compute stats for checklist progress
  const totalSteps = useMemo(() => {
    return recommendations.reduce((acc, rec) => acc + rec.steps.length, 0);
  }, [recommendations]);

  const completedCount = useMemo(() => {
    return Object.keys(completedItems).filter(key => completedItems[key]).length;
  }, [completedItems]);

  const progressPercentage = useMemo(() => {
    if (totalSteps === 0) return 0;
    return Math.round((completedCount / totalSteps) * 100);
  }, [completedCount, totalSteps]);

  const toggleCheck = (stepId: string) => {
    setCompletedItems(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  // Generate downloadable blueprint report in Markdown format
  const handleDownloadBlueprint = () => {
    setBlueprintGenerated(true);
    
    let content = `# COMPLIANCE & SECURITY HARDENING BLUEPRINT\n`;
    content += `Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}\n`;
    content += `Scope: Separation of Duties (SoD) Audit and Identity Threat Remediation\n`;
    content += `======================================================================\n\n`;
    content += `## Current Risk Exposure Analysis\n`;
    content += `Detected compliance violations: ${violations.length}\n`;
    content += `Assessed risk types:\n`;
    violations.forEach(v => {
      content += `- [${v.severity}] ${v.risk_type}: ${v.justification} (Framework: ${v.compliance_framework})\n`;
    });
    content += `\n----------------------------------------------------------------------\n\n`;
    content += `## Systemic Architectural Remediations\n\n`;

    recommendations.forEach((rec, idx) => {
      content += `### Recommendation ${idx + 1}: ${rec.title}\n`;
      content += `* **Target Compliance Framework:** ${rec.framework}\n`;
      content += `* **Mitigation Priority:** ${rec.priority}\n`;
      content += `* **Summary:** ${rec.summary}\n\n`;
      content += `#### Actionable Execution Steps:\n`;
      rec.steps.forEach((step, sIdx) => {
        const isCompleted = completedItems[`${rec.id}-${sIdx}`] ? "[COMPLETED]" : "[PENDING]";
        content += `${sIdx + 1}. ${isCompleted} ${step}\n`;
      });
      content += `\n#### Reference Architectural Snippet (${rec.language.toUpperCase()}):\n\`\`\`${rec.language}\n${rec.codeSnippet}\n\`\`\`\n\n`;
      content += `----------------------------------------------------------------------\n\n`;
    });

    content += `## Hardening Implementation Checklist Progress\n`;
    content += `Completed items: ${completedCount} / ${totalSteps} (${progressPercentage}% System Hardened)\n\n`;
    content += `This blueprint provides actionable, high-priority systems modifications to preserve compliance standards. All system logic changes must undergo rigorous staging and regression verification before final production deployment.`;

    // Download flow
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `security_hardening_blueprint_${new Date().toISOString().slice(0,10)}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setBlueprintGenerated(false);
    }, 4000);
  };

  return (
    <div className="glass-panel rounded-xl border border-zinc-800 shadow-xl overflow-hidden mt-6 text-left" id="compliance-remediation-playbook">
      <div className="px-5 py-4.5 border-b border-zinc-800/80 bg-zinc-900/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-lg ${accent.bg} text-white`}>
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-100 uppercase tracking-wider">
              {t.playbookTitle || "🛡️ Strategic Compliance Hardening Playbook"}
            </h3>
            <p className="text-[10px] text-zinc-400 mt-0.5 leading-normal">
              {t.playbookSubtitle || "Actionable recommendations & systemic controls tailored to detected vulnerabilities."}
            </p>
          </div>
        </div>

        <button
          onClick={handleDownloadBlueprint}
          className={`shrink-0 flex items-center justify-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-emerald-950/20`}
        >
          {blueprintGenerated ? (
            <>
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.blueprintSuccess || "Blueprint Downloaded!"}
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5" />
              {t.blueprintBtn || "Download Staging Blueprint"}
            </>
          )}
        </button>
      </div>

      <div className="p-5 space-y-6">
        {/* Interactive Hardening Dashboard / Progress Tracker */}
        <div className="bg-zinc-950/60 rounded-xl p-4 border border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 w-full sm:w-auto">
            <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">
              {t.interactiveChecklist || "System Hardening Progress"}
            </span>
            <div className="flex items-center gap-2.5">
              <span className={`text-xl font-bold font-mono ${progressPercentage === 100 ? "text-emerald-400" : accent.text}`}>
                {progressPercentage}%
              </span>
              <span className="text-[10px] text-zinc-400">
                ({completedCount} of {totalSteps} recommendations verified)
              </span>
            </div>
          </div>

          <div className="w-full sm:flex-1 max-w-xs space-y-1.5">
            <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/40">
              <div 
                className={`h-full transition-all duration-500 rounded-full ${
                  progressPercentage === 100 ? "bg-emerald-500" : accent.bg
                }`}
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[9px] text-zinc-500 font-mono">
              <span>Legacy State</span>
              <span>Fully Remediated</span>
            </div>
          </div>
        </div>

        {/* Tailored Remediations */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-amber-500" />
            Vulnerability Countermeasures
          </h4>

          <div className="space-y-3.5">
            {recommendations.map((rec, rIdx) => {
              const isExpanded = expandedIndex === rIdx;
              const priorityColor = 
                rec.priority === "CRITICAL" 
                  ? "bg-red-950 text-red-400 border-red-900/50" 
                  : rec.priority === "HIGH"
                    ? "bg-amber-950 text-amber-400 border-amber-900/50"
                    : "bg-blue-950 text-blue-400 border-blue-900/50";

              return (
                <div 
                  key={rec.id} 
                  className={`bg-zinc-900/30 rounded-xl border transition-all duration-200 overflow-hidden ${
                    isExpanded ? "border-zinc-700/80 bg-zinc-900/50" : "border-zinc-800/60 hover:border-zinc-750"
                  }`}
                >
                  {/* Collapsible Header */}
                  <div 
                    onClick={() => setExpandedIndex(isExpanded ? null : rIdx)}
                    className="p-4 flex items-start justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[8.5px] font-mono px-1.5 py-0.5 rounded border leading-none font-bold tracking-wide ${priorityColor}`}>
                          {rec.priority}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-medium">
                          {rec.framework}
                        </span>
                      </div>
                      <h5 className="text-sm font-bold text-zinc-100 truncate">
                        {rec.title}
                      </h5>
                      <p className="text-xs text-zinc-400 leading-normal line-clamp-1">
                        {rec.summary}
                      </p>
                    </div>

                    <div className="text-zinc-500 hover:text-zinc-300 p-1">
                      {isExpanded ? <ChevronUp className="h-4.5 w-4.5" /> : <ChevronDown className="h-4.5 w-4.5" />}
                    </div>
                  </div>

                  {/* Expanded detail section */}
                  {isExpanded && (
                    <div className="border-t border-zinc-800 bg-zinc-950/40 p-4 space-y-4 animate-fadeIn">
                      {/* Step-by-step checklist */}
                      <div className="space-y-2.5">
                        <span className="text-[9.5px] font-bold text-zinc-500 uppercase tracking-wider block">
                          Remediation Checklist
                        </span>
                        
                        <div className="space-y-2">
                          {rec.steps.map((step, sIdx) => {
                            const stepId = `${rec.id}-${sIdx}`;
                            const isDone = !!completedItems[stepId];
                            return (
                              <div 
                                key={sIdx}
                                onClick={() => toggleCheck(stepId)}
                                className="flex items-start gap-2.5 p-2 rounded-lg bg-zinc-900/40 hover:bg-zinc-900/80 border border-zinc-800/30 cursor-pointer select-none text-left transition-all"
                              >
                                <div className="mt-0.5 shrink-0 text-zinc-400">
                                  {isDone ? (
                                    <CheckSquare className="h-4 w-4 text-emerald-400" />
                                  ) : (
                                    <Square className="h-4 w-4" />
                                  )}
                                </div>
                                <span className={`text-xs ${isDone ? "text-zinc-400 line-through decoration-zinc-600/60" : "text-zinc-200"}`}>
                                  {step}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Reference code implementation snip */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[9.5px] font-bold text-zinc-500 uppercase tracking-wider block flex items-center gap-1.5">
                            <Code className="h-3.5 w-3.5" />
                            Reference Implementation ({rec.language})
                          </span>
                        </div>

                        <div className="relative rounded-lg overflow-hidden border border-zinc-800/80 bg-zinc-950 shadow-inner">
                          <pre className="p-3 overflow-x-auto text-[10px] font-mono text-emerald-400 leading-relaxed text-left whitespace-pre-wrap sm:whitespace-pre select-all">
                            <code>{rec.codeSnippet}</code>
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
