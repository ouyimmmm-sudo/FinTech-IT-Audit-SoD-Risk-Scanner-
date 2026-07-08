export interface ComplianceViolation {
  log_ids: string[];
  risk_type: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | string;
  justification: string;
  compliance_framework: string;
}

export interface AuditScanResponse {
  success: boolean;
  results: ComplianceViolation[];
  engine: string;
  message?: string;
}

export interface LogRow {
  log_id: string;
  timestamp: string;
  user_id: string;
  role_status: string;
  action: string;
  resource: string;
  amount_usd?: string;
  ip_address: string;
  session_id: string;
  approval_required: string;
  [key: string]: any;
}
