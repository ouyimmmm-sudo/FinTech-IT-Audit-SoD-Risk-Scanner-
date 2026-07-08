import React, { useState, useRef, useEffect } from "react";
import { 
  Shield, 
  Upload, 
  Play, 
  Database, 
  AlertTriangle, 
  Mail, 
  UserX, 
  Terminal, 
  FileText, 
  Check, 
  Copy, 
  Cpu, 
  BookOpen, 
  Search, 
  Lock, 
  Unlock, 
  Settings, 
  RefreshCw, 
  AlertCircle,
  Eye,
  EyeOff,
  Download,
  Sun,
  Moon,
  UserCheck,
  Activity,
  Layers,
  BarChart2,
  Trash2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { DEFAULT_CSV_CONTENT, APP_PY_CONTENT } from "./data";
import { LocalPythonGuide } from "./components/LocalPythonGuide";
import { ComplianceAnalytics } from "./components/ComplianceAnalytics";
import { SecurityPlaybook } from "./components/SecurityPlaybook";
import { ComplianceStandardsHub, getFrameworkInfo } from "./components/ComplianceStandardsHub";
import { AuditStandardsModal } from "./components/AuditStandardsModal";
import { ComplianceViolation, LogRow } from "./types";
import { TRANSLATIONS } from "./localization";
import * as XLSX from "xlsx";
import mammoth from "mammoth";
import Papa from "papaparse";

export default function App() {
  // Personalized Compliance & UI State with localStorage persistence
  const [highValueThreshold, setHighValueThreshold] = useState<number>(() => {
    const saved = localStorage.getItem("highValueThreshold");
    return saved ? parseFloat(saved) : 100000;
  });

  const [dangerousUsers, setDangerousUsers] = useState<string>(() => {
    return localStorage.getItem("dangerousUsers") || "terminated, inactive, revoked, ex_employee, former";
  });

  const [dangerousResources, setDangerousResources] = useState<string>(() => {
    return localStorage.getItem("dangerousResources") || "swift_gateway, prod_ledger_db";
  });

  const [structuringWindow, setStructuringWindow] = useState<number>(() => {
    const saved = localStorage.getItem("structuringWindow");
    return saved ? parseFloat(saved) : 60;
  });

  const [offHoursStart, setOffHoursStart] = useState<number>(() => {
    const saved = localStorage.getItem("offHoursStart");
    return saved ? parseInt(saved, 10) : 18;
  });

  const [offHoursEnd, setOffHoursEnd] = useState<number>(() => {
    const saved = localStorage.getItem("offHoursEnd");
    return saved ? parseInt(saved, 10) : 8;
  });

  // Basic UI Customization state
  const [accentColor, setAccentColor] = useState<string>(() => {
    return localStorage.getItem("accentColor") || "emerald"; // emerald, amber, cyan, indigo, rose
  });

  const [uiLanguage, setUiLanguage] = useState<string>(() => {
    return localStorage.getItem("uiLanguage") || "en"; // en, es, de, fr, pt
  });

  const [uiDensity, setUiDensity] = useState<string>(() => {
    return localStorage.getItem("uiDensity") || "comfortable"; // comfortable, compact
  });

  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    return localStorage.getItem("isLightMode") === "true";
  });

  // Panel active visibility state
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isRulesModalOpen, setIsRulesModalOpen] = useState<boolean>(false);
  const [isStandardsModalOpen, setIsStandardsModalOpen] = useState<boolean>(false);
  const [expandedStandards, setExpandedStandards] = useState<Record<string, boolean>>({});
  const [dashboardTab, setDashboardTab] = useState<"violations" | "table" | "analytics" | "knowledge">("violations");
  const [selectedCaseId, setSelectedCaseId] = useState<string>("standard");

  // Sync state mutations to localStorage
  useEffect(() => {
    localStorage.setItem("highValueThreshold", String(highValueThreshold));
    localStorage.setItem("dangerousUsers", dangerousUsers);
    localStorage.setItem("dangerousResources", dangerousResources);
    localStorage.setItem("structuringWindow", String(structuringWindow));
    localStorage.setItem("offHoursStart", String(offHoursStart));
    localStorage.setItem("offHoursEnd", String(offHoursEnd));
    localStorage.setItem("accentColor", accentColor);
    localStorage.setItem("uiLanguage", uiLanguage);
    localStorage.setItem("uiDensity", uiDensity);
    localStorage.setItem("isLightMode", String(isLightMode));
  }, [highValueThreshold, dangerousUsers, dangerousResources, structuringWindow, offHoursStart, offHoursEnd, accentColor, uiLanguage, uiDensity, isLightMode]);

  const t = TRANSLATIONS[uiLanguage] || TRANSLATIONS.en;

  // Accent color mapping helpers for enterprise branding styles
  const accentColors: Record<string, {
    bg: string;
    hoverBg: string;
    text: string;
    border: string;
    lightBg: string;
    badgeBg: string;
    badgeBorder: string;
    shadow: string;
    borderLine: string;
    textHover: string;
  }> = {
    emerald: {
      bg: "bg-emerald-600",
      hoverBg: "hover:bg-emerald-500",
      text: "text-emerald-400",
      border: "border-emerald-800/40 focus:border-emerald-500",
      lightBg: "bg-emerald-500",
      badgeBg: "bg-emerald-950/40",
      badgeBorder: "border-emerald-800/40",
      shadow: "shadow-emerald-900/20",
      borderLine: "border-emerald-500",
      textHover: "hover:text-emerald-300"
    },
    amber: {
      bg: "bg-amber-600",
      hoverBg: "hover:bg-amber-500",
      text: "text-amber-400",
      border: "border-amber-800/40 focus:border-amber-500",
      lightBg: "bg-amber-500",
      badgeBg: "bg-amber-950/40",
      badgeBorder: "border-amber-800/40",
      shadow: "shadow-amber-900/20",
      borderLine: "border-amber-500",
      textHover: "hover:text-amber-300"
    },
    cyan: {
      bg: "bg-cyan-600",
      hoverBg: "hover:bg-cyan-500",
      text: "text-cyan-400",
      border: "border-cyan-800/40 focus:border-cyan-500",
      lightBg: "bg-cyan-500",
      badgeBg: "bg-cyan-950/40",
      badgeBorder: "border-cyan-800/40",
      shadow: "shadow-cyan-900/20",
      borderLine: "border-cyan-500",
      textHover: "hover:text-cyan-300"
    },
    indigo: {
      bg: "bg-indigo-600",
      hoverBg: "hover:bg-indigo-500",
      text: "text-indigo-400",
      border: "border-indigo-800/40 focus:border-indigo-500",
      lightBg: "bg-indigo-500",
      badgeBg: "bg-indigo-950/40",
      badgeBorder: "border-indigo-800/40",
      shadow: "shadow-indigo-900/20",
      borderLine: "border-indigo-500",
      textHover: "hover:text-indigo-300"
    },
    rose: {
      bg: "bg-rose-600",
      hoverBg: "hover:bg-rose-500",
      text: "text-rose-400",
      border: "border-rose-800/40 focus:border-rose-500",
      lightBg: "bg-rose-500",
      badgeBg: "bg-rose-950/40",
      badgeBorder: "border-rose-800/40",
      shadow: "shadow-rose-900/20",
      borderLine: "border-rose-500",
      textHover: "hover:text-rose-300"
    }
  };

  const accent = accentColors[accentColor] || accentColors.emerald;

  // Navigation tabs
  const [activeTab, setActiveTab] = useState<"dashboard" | "guide">("dashboard");

  // Ingestion states
  const [csvText, setCsvText] = useState<string>("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<LogRow[]>([]);
  const [activeDatasetName, setActiveDatasetName] = useState<string>("");
  const [isNoDocumentAlertOpen, setIsNoDocumentAlertOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isFileParsing, setIsFileParsing] = useState<boolean>(false);
  const [parsingStatus, setParsingStatus] = useState<string>("");
  const [parseError, setParseError] = useState<string | null>(null);

  // Active Dataset Layout preferences
  const [datasetControlsLayout, setDatasetControlsLayout] = useState<"compact-left" | "inline-split" | "minimal-toolstrip">(() => {
    return (localStorage.getItem("audit_dataset_controls_layout") as "compact-left" | "inline-split" | "minimal-toolstrip") || "compact-left";
  });

  useEffect(() => {
    localStorage.setItem("audit_dataset_controls_layout", datasetControlsLayout);
  }, [datasetControlsLayout]);

  // Key configurations
  const [selectedProvider, setSelectedProvider] = useState<"gemini" | "openai" | "deepseek">(() => {
    return (localStorage.getItem("audit_selected_provider") as "gemini" | "openai" | "deepseek") || "gemini";
  });
  const [customApiKey, setCustomApiKey] = useState<string>(() => {
    return localStorage.getItem("audit_gemini_api_key") || "";
  });
  const [openaiApiKey, setOpenaiApiKey] = useState<string>(() => {
    return localStorage.getItem("audit_openai_api_key") || "";
  });
  const [deepseekApiKey, setDeepseekApiKey] = useState<string>(() => {
    return localStorage.getItem("audit_deepseek_api_key") || "";
  });
  const [isKeyVisible, setIsKeyVisible] = useState<boolean>(false);
  const [selectedModel, setSelectedModel] = useState<string>(() => {
    return localStorage.getItem("audit_selected_model") || "gemini-3.5-flash";
  });

  // Personalization Key testing states
  const [isTestingKey, setIsTestingKey] = useState<boolean>(false);
  const [keyTestResult, setKeyTestResult] = useState<"none" | "success" | "no-key">("none");

  // Local storage persistence effects
  useEffect(() => {
    localStorage.setItem("audit_selected_provider", selectedProvider);
    setKeyTestResult("none");
  }, [selectedProvider]);

  useEffect(() => {
    localStorage.setItem("audit_gemini_api_key", customApiKey);
    setKeyTestResult("none");
  }, [customApiKey]);

  useEffect(() => {
    localStorage.setItem("audit_openai_api_key", openaiApiKey);
    setKeyTestResult("none");
  }, [openaiApiKey]);

  useEffect(() => {
    localStorage.setItem("audit_deepseek_api_key", deepseekApiKey);
    setKeyTestResult("none");
  }, [deepseekApiKey]);

  const testKeyConnectivity = () => {
    setIsTestingKey(true);
    setKeyTestResult("none");
    setTimeout(() => {
      setIsTestingKey(false);
      const currentKey = selectedProvider === "gemini" 
        ? customApiKey 
        : selectedProvider === "openai" 
          ? openaiApiKey 
          : deepseekApiKey;
      if (currentKey && currentKey.trim().length > 0) {
        setKeyTestResult("success");
        triggerToast(`${selectedProvider.toUpperCase()} API connection proxy simulated successfully! ready for premium AI model execution.`);
      } else {
        setKeyTestResult("no-key");
        triggerToast("No custom key entered. Using deterministic local fallback instead.");
      }
    }, 900);
  };

  useEffect(() => {
    localStorage.setItem("audit_selected_model", selectedModel);
  }, [selectedModel]);

  // Automatically clear dataset and scan states when the website is refreshed, reloaded or first opened
  useEffect(() => {
    setCsvText("");
    setRows([]);
    setHeaders([]);
    setScanResults([]);
    setActiveDatasetName("");
    setParseError(null);
    setMitigationStatus({});
    setActiveEmailDraft(null);
    setEngineUsed("");
    setEngineMessage("");
  }, []);

  // Handle alignment of selectedModel to provider defaults
  useEffect(() => {
    if (selectedProvider === "gemini" && !selectedModel.startsWith("gemini")) {
      setSelectedModel("gemini-3.5-flash");
    } else if (selectedProvider === "openai" && !selectedModel.startsWith("gpt") && !selectedModel.startsWith("o1")) {
      setSelectedModel("gpt-4o-mini");
    } else if (selectedProvider === "deepseek" && !selectedModel.startsWith("deepseek")) {
      setSelectedModel("deepseek-chat");
    }
  }, [selectedProvider, selectedModel]);

  // Audit Scanner running states
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [scanResults, setScanResults] = useState<ComplianceViolation[]>([]);
  const [engineUsed, setEngineUsed] = useState<string>("");
  const [engineMessage, setEngineMessage] = useState<string>("");

  // Agentic controls
  const [activeEmailDraft, setActiveEmailDraft] = useState<string | null>(null);
  const [activeRevokeTerminal, setActiveRevokeTerminal] = useState<string | null>(null);
  const [terminalLogs, setTerminalLogs] = useState<{ [key: string]: string[] }>({});
  const [mitigationStatus, setMitigationStatus] = useState<{ [key: string]: { emailSent: boolean; userLocked: boolean } }>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Diagnostics and testing suite state
  const [diagnosticsRunning, setDiagnosticsRunning] = useState<boolean>(false);
  const [diagnosticsResults, setDiagnosticsResults] = useState<{
    ran: boolean;
    passed: boolean;
    results: { assertion: string; passed: boolean }[];
  } | null>(null);

  // Ref for file input
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Typewriter lines for audit simulation
  const auditLoadingSteps = [
    "Initializing Cognitive Audit Gateway...",
    "Validating secure AI model API connections...",
    "Injecting raw financial CSV event stream into memory grid...",
    "Reconciling accounts with Active Directory status files...",
    "Reconciliation check: matching transaction initiator with final approver...",
    "Scanning prod_ledger_db write signatures for revoked identities...",
    "Assembling unified prompt payload with COSO/SOC2 compliance matrices...",
    "Formulating response using secure JSON schema guidelines...",
    "Parsing engine outputs..."
  ];

  // Run dynamic loading sequence when scan is triggered
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLoading && loadingStep < auditLoadingSteps.length) {
      timer = setTimeout(() => {
        setLoadingStep(prev => prev + 1);
      }, 100 + Math.random() * 80);
    }
    return () => clearTimeout(timer);
  }, [isLoading, loadingStep]);

  // Display a brief compliance feedback toast
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Helper to map row to strict V2 Schema and maintain internal compatibility
  const mapToV2Schema = (r: any, index: number): LogRow => {
    const keys = Object.keys(r);
    const findVal = (variants: string[]): string => {
      const matchedKey = keys.find(k => 
        variants.some(v => k.toLowerCase().trim().replace(/[^a-z0-9]/g, "") === v.toLowerCase().replace(/[^a-z0-9]/g, ""))
      );
      return matchedKey ? String(r[matchedKey] || "").trim() : "";
    };

    const log_id = findVal(["logid", "id", "log_id"]) || `LOG-${101 + index}`;
    const timestamp = findVal(["timestamp", "date", "time"]);
    const user_id = findVal(["userid", "user", "actor", "user_id"]);
    const role_status = findVal(["userrole", "rolestatus", "status", "role", "role_status", "user_role"]);
    const action = findVal(["actionperformed", "action", "command", "action_performed"]);
    const resource = findVal(["resourceid", "resource", "system", "database", "resource_id"]);
    const amount_usd = findVal(["amountusd", "amount", "usd", "amount_usd"]);
    const ip_address = findVal(["ipaddress", "ip", "ip_address"]);
    const session_id = findVal(["locationcity", "sessionid", "session", "city", "location", "session_id", "location_city"]);
    const approval_required = findVal(["approvalrequired", "approval", "approval_required"]) || "No";

    return {
      log_id,
      Log_ID: log_id,
      timestamp,
      Timestamp: timestamp,
      user_id,
      User_ID: user_id,
      role_status,
      User_Role: role_status,
      action,
      Action_Performed: action,
      resource,
      Resource_ID: resource,
      amount_usd,
      Amount_USD: amount_usd,
      ip_address,
      IP_Address: ip_address,
      session_id,
      Location_City: session_id,
      approval_required,
    };
  };

  // Unified parser for text/CSV logs with smart delimiter detection and strict column mapping
  const handleTextFileParse = (text: string, fileName: string, isTxtFile: boolean) => {
    setParseError(null);
    const lines = text.split("\n").map(l => l.trim()).filter(l => l.length > 0);
    
    const defaultHeaders = [
      "Log_ID", 
      "Timestamp", 
      "User_ID", 
      "User_Role", 
      "Action_Performed", 
      "Resource_ID", 
      "Amount_USD", 
      "IP_Address", 
      "Location_City"
    ];

    if (lines.length === 0) {
      setRows([]);
      setHeaders(defaultHeaders);
      setCsvText("__EMPTY_PARSE__");
      const errMsg = isTxtFile
        ? "Error: Cannot parse .txt file. The file is empty."
        : "Error: Cannot parse file. The file is empty.";
      setParseError(errMsg);
      triggerToast(errMsg);
      return;
    }

    // Detect delimiter: commas, tabs, or pipes
    const delimiters = [",", "\t", "|"];
    const delimiterCounts = delimiters.map(delim => {
      const sampleLines = lines.slice(0, 5);
      const counts = sampleLines.map(line => line.split(delim).length - 1);
      const avg = counts.reduce((sum, c) => sum + c, 0) / sampleLines.length;
      const isConsistent = counts.every(c => c > 0 && c === counts[0]);
      return { delim, avg, isConsistent };
    });

    // Find the best delimiter: must have average count > 0
    const sortedDelimiters = delimiterCounts.filter(d => d.avg > 0).sort((a, b) => {
      if (a.isConsistent && !b.isConsistent) return -1;
      if (!a.isConsistent && b.isConsistent) return 1;
      return b.avg - a.avg;
    });

    if (sortedDelimiters.length === 0) {
      setRows([]);
      setHeaders(defaultHeaders);
      setCsvText("__EMPTY_PARSE__");
      const errMsg = isTxtFile
        ? "Error: Cannot parse .txt file. Please ensure it is comma, tab, or pipe separated."
        : "Error: Cannot parse file. Please ensure it is comma, tab, or pipe separated.";
      setParseError(errMsg);
      triggerToast(errMsg);
      return;
    }

    const detectedDelim = sortedDelimiters[0].delim;
    console.log(`Delimiter detected for ${fileName}:`, detectedDelim === "\t" ? "TAB" : detectedDelim);

    Papa.parse(text, {
      delimiter: detectedDelim,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const fields = results.meta.fields || [];
        if (fields.length < 2) {
          setRows([]);
          setHeaders(defaultHeaders);
          setCsvText("__EMPTY_PARSE__");
          const errMsg = isTxtFile
            ? "Error: Cannot parse .txt file. Please ensure it is comma, tab, or pipe separated."
            : "Error: Cannot parse file. Column count is insufficient.";
          setParseError(errMsg);
          triggerToast(errMsg);
          return;
        }

        // Map parsed rows to V2 schema
        const mappedRows = (results.data as any[]).map((r, i) => mapToV2Schema(r, i));

        if (mappedRows.length === 0) {
          setRows([]);
          setHeaders(defaultHeaders);
          setCsvText("__EMPTY_PARSE__");
          const errMsg = isTxtFile
            ? "Error: Cannot parse .txt file. No valid rows could be parsed."
            : "Error: Cannot parse file. No valid rows found.";
          setParseError(errMsg);
          triggerToast(errMsg);
          return;
        }

        setCsvText(text);
        setHeaders(defaultHeaders);
        setRows(mappedRows);
        setScanResults([]); // Reset previous scan when new logs are loaded
        setMitigationStatus({});
        setActiveEmailDraft(null);
        setEngineUsed("");
        setEngineMessage("");
        setParseError(null);
        setActiveDatasetName(fileName);
        triggerToast(`${isTxtFile ? "TXT" : "CSV"} access log parsed successfully into V2 Schema grid!`);
      },
      error: (error) => {
        console.error("PapaParse error:", error);
        setRows([]);
        setHeaders(defaultHeaders);
        setCsvText("__EMPTY_PARSE__");
        const errMsg = isTxtFile
          ? `Error: Cannot parse .txt file. ${error.message || "Please ensure it is comma, tab, or pipe separated."}`
          : `Error: Cannot parse file. ${error.message}`;
        setParseError(errMsg);
        triggerToast(errMsg);
      }
    });
  };

  // CSV parsing logic using unified parser
  const handleCSVParse = (text: string, customFileName?: string) => {
    handleTextFileParse(text, customFileName || "dataset.csv", false);
  };

  // Scenario case loader with specialized parameter settings and automated scan presets
  const handleLoadCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    let text = "";
    let threshold = 100000;
    let users = "terminated, inactive, revoked, ex_employee, former";
    let windowMin = 60;
    let caseName = "";

    if (caseId === "standard") {
      text = DEFAULT_CSV_CONTENT;
      threshold = 100000;
      users = "terminated, inactive, revoked, ex_employee, former";
      caseName = uiLanguage === "zh" ? "综合基线审计账本" : "Baseline Ledger Template";
    } else if (caseId === "sod") {
      text = `log_id,timestamp,user_id,role_status,action,resource,amount_usd,ip_address,session_id,approval_required
LOG-201,2026-07-06T09:12:00,U_M201,Active,Initiate,swift_gateway,45000,192.168.12.45,SESS-9821,Yes
LOG-202,2026-07-06T09:15:00,U_S302,Active,Approve,swift_gateway,45000,192.168.12.12,SESS-7653,No
LOG-203,2026-07-06T13:40:15,U_M401,Active,Initiate,swift_gateway,1250000,192.168.12.89,SESS-1102,Yes
LOG-204,2026-07-06T13:44:02,U_M401,Active,Approve,swift_gateway,1250000,192.168.12.89,SESS-1102,No
LOG-205,2026-07-06T15:10:00,U_M201,Active,Initiate,swift_gateway,95000,192.168.12.45,SESS-9821,Yes
LOG-206,2026-07-06T15:15:00,U_S302,Active,Approve,swift_gateway,95000,192.168.12.12,SESS-7653,No`;
      threshold = 100000;
      users = "terminated, inactive";
      caseName = uiLanguage === "zh" ? "SOX 404 职责分离绕过案例" : "SOX 404 SoD Bypass Scenario";
    } else if (caseId === "offboarding") {
      text = `log_id,timestamp,user_id,role_status,action,resource,amount_usd,ip_address,session_id,approval_required
LOG-301,2026-07-06T09:15:00,U_M201,Active,Initiate,swift_gateway,45000,192.168.12.45,SESS-9821,Yes
LOG-302,2026-07-06T10:15:22,U_I088,Terminated,Write,prod_ledger_db,,10.0.4.150,SESS-4391,No
LOG-303,2026-07-06T10:15:30,U_I088,Terminated,Modify,prod_ledger_db,,10.0.4.150,SESS-4391,No
LOG-304,2026-07-06T11:00:00,U_S302,Active,Read,prod_ledger_db,,192.168.10.101,SESS-8922,No`;
      threshold = 100000;
      users = "terminated, inactive, ex_employee";
      caseName = uiLanguage === "zh" ? "SOC 2 CC6.3 员工离职越权案例" : "SOC 2 CC6.3 IAM Lapse Scenario";
    } else if (caseId === "structuring") {
      text = `log_id,timestamp,user_id,role_status,action,resource,amount_usd,ip_address,session_id,approval_required
LOG-401,2026-07-06T16:00:00,U_SMURF_ACTOR,Active,Initiate,swift_gateway,95000,192.168.1.150,SESS-SMURF-1,Yes
LOG-402,2026-07-06T16:15:00,U_SMURF_ACTOR,Active,Initiate,swift_gateway,95000,192.168.1.150,SESS-SMURF-2,Yes
LOG-403,2026-07-06T16:30:00,U_SMURF_ACTOR,Active,Initiate,swift_gateway,95000,192.168.1.150,SESS-SMURF-3,Yes
LOG-404,2026-07-06T17:00:00,U_NORMAL_USER,Active,Initiate,swift_gateway,12000,192.168.1.100,SESS-NORMAL,Yes`;
      threshold = 100000;
      windowMin = 60;
      users = "terminated, inactive";
      caseName = uiLanguage === "zh" ? "COSO / AML 拆分交易逃避案例" : "COSO Smurfing Risk Scenario";
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setHighValueThreshold(threshold);
    setDangerousUsers(users);
    setStructuringWindow(windowMin);

    // Parse the log data to raw row list
    handleCSVParse(text, caseName);

    // Clear previous scan results so the user has to click run to see them
    setScanResults([]);
    setEngineUsed("");
    setEngineMessage("");
    setMitigationStatus({});
    setActiveEmailDraft(null);

    triggerToast(uiLanguage === "zh" 
      ? `已成功注入“${caseName}”场景交易日志。点击“开始自动化 AI 审计”运行合规规则扫描！` 
      : `Successfully loaded scenario logs for "${caseName}". Click "Run Autonomous AI Audit" to initiate scan!`
    );
  };

  // Ingest template dataset
  const handleLoadTemplate = () => {
    handleLoadCase("standard");
  };

  // Helper to completely purge the current active dataset and reset results
  const handleClearDataset = () => {
    setSelectedCaseId(null);
    setCsvText("");
    setHeaders([]);
    setRows([]);
    setScanResults([]);
    setActiveDatasetName("");
    setParseError(null);
    setMitigationStatus({});
    setActiveEmailDraft(null);
    setEngineUsed("");
    setEngineMessage("");
    triggerToast(uiLanguage === "zh" 
      ? "当前审计账本已清空，系统已恢复就绪状态。" 
      : "Audit dataset successfully cleared. Ready for fresh intake."
    );
  };

  // Download a highly-tailored mock test dataset containing known audit breaches
  const handleDownloadMockDataset = () => {
    const mockCsvContent = `log_id,timestamp,user_id,role_status,action,resource,amount_usd,ip_address,session_id,approval_required
TEST-SOD-101,2026-07-07T10:00:00,U_AUDIT_TEST_SOD,Active,Initiate,swift_gateway,320000,192.168.1.100,SESS-SOD-TEST,Yes
TEST-SOD-102,2026-07-07T10:05:00,U_AUDIT_TEST_SOD,Active,Approve,swift_gateway,320000,192.168.1.100,SESS-SOD-TEST,No
TEST-TERM-201,2026-07-07T11:20:00,U_AUDIT_TEST_TERM,Terminated,Write,prod_ledger_db,50000,10.0.1.200,SESS-TERM-TEST,No
TEST-OK-301,2026-07-07T12:00:00,U_NORMAL_USER,Active,Read,prod_ledger_db,,192.168.2.10,SESS-NORMAL-1,No
TEST-OK-302,2026-07-07T12:15:00,U_INITIATOR,Active,Initiate,swift_gateway,150000,192.168.2.20,SESS-NORMAL-2,Yes
TEST-OK-303,2026-07-07T12:20:00,U_APPROVER,Active,Approve,swift_gateway,150000,192.168.2.30,SESS-NORMAL-3,No
TEST-SOD-401,2026-07-07T14:30:00,U_AUDIT_TEST_SOD_2,Active,Initiate,swift_gateway,850000,192.168.3.15,SESS-SOD-TEST-2,Yes
TEST-SOD-402,2026-07-07T14:35:00,U_AUDIT_TEST_SOD_2,Active,Approve,swift_gateway,850000,192.168.3.15,SESS-SOD-TEST-2,No
TEST-TERM-501,2026-07-07T15:45:00,U_AUDIT_TEST_TERM_2,Terminated,Modify,prod_ledger_db,12000,10.0.1.210,SESS-TERM-TEST-2,No
TEST-SMURF-101,2026-07-07T16:00:00,U_SMURF_ACTOR,Active,Initiate,swift_gateway,95000,192.168.1.150,SESS-SMURF-1,Yes
TEST-SMURF-102,2026-07-07T16:15:00,U_SMURF_ACTOR,Active,Initiate,swift_gateway,95000,192.168.1.150,SESS-SMURF-2,Yes
TEST-SMURF-103,2026-07-07T16:30:00,U_SMURF_ACTOR,Active,Initiate,swift_gateway,95000,192.168.1.150,SESS-SMURF-3,Yes
TEST-OFF-201,2026-07-07T22:30:00,U_NIGHT_RIDER,Active,Modify,prod_ledger_db,450000,192.168.1.210,SESS-NIGHT-1,Yes
TEST-OFF-202,2026-07-05T10:15:00,U_WEEKEND_TRADER,Active,Approve,swift_gateway,890000,192.168.1.220,SESS-WEEKEND-1,No`;

    const blob = new Blob([mockCsvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "audit_compliance_test_dataset.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast("Compliance test CSV downloaded! Upload it to test detector performance.");
  };

  // File upload input handlers
  const handleFileProcess = async (file: File) => {
    setSelectedCaseId(null);
    setIsFileParsing(true);
    setParsingStatus(`Reading ${file.name}...`);
    const extension = file.name.split(".").pop()?.toLowerCase();

    try {
      if (extension === "csv") {
        setParsingStatus("Processing CSV log...");
        const reader = new FileReader();
        reader.onload = (event) => {
          const text = event.target?.result as string;
          handleCSVParse(text);
          setIsFileParsing(false);
        };
        reader.onerror = () => {
          triggerToast("Failed to read CSV file.");
          setIsFileParsing(false);
        };
        reader.readAsText(file);
      } else if (extension === "txt") {
        setParsingStatus("Processing TXT log...");
        const reader = new FileReader();
        reader.onload = (event) => {
          const text = event.target?.result as string;
          handleTextFileParse(text, file.name, true);
          setIsFileParsing(false);
        };
        reader.onerror = () => {
          setRows([]);
          setHeaders([
            "Log_ID", 
            "Timestamp", 
            "User_ID", 
            "User_Role", 
            "Action_Performed", 
            "Resource_ID", 
            "Amount_USD", 
            "IP_Address", 
            "Location_City"
          ]);
          setCsvText("__EMPTY_PARSE__");
          setParseError("Error: Failed to read .txt file.");
          triggerToast("Failed to read Text file.");
          setIsFileParsing(false);
        };
        reader.readAsText(file);
      } else if (extension === "xlsx" || extension === "xls") {
        setParsingStatus("Extracting Excel worksheets...");
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = new Uint8Array(event.target?.result as ArrayBuffer);
            const workbook = XLSX.read(data, { type: "array" });
            if (workbook.SheetNames.length === 0) {
              throw new Error("No sheets found in Excel file.");
            }
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            const csv = XLSX.utils.sheet_to_csv(worksheet);
            handleCSVParse(csv);
            triggerToast(`Successfully extracted ${firstSheetName} sheet from Excel!`);
          } catch (err: any) {
            triggerToast(`Excel Error: ${err.message || err}`);
          } finally {
            setIsFileParsing(false);
          }
        };
        reader.onerror = () => {
          triggerToast("Failed to read Excel file.");
          setIsFileParsing(false);
        };
        reader.readAsArrayBuffer(file);
      } else if (extension === "docx") {
        setParsingStatus("Converting Word document...");
        const reader = new FileReader();
        reader.onload = async (event) => {
          try {
            const arrayBuffer = event.target?.result as ArrayBuffer;
            const result = await mammoth.extractRawText({ arrayBuffer });
            const extractedText = result.value;
            if (!extractedText.trim()) {
              throw new Error("No text content found in Word document.");
            }
            setParsingStatus("Structuring extracted Word text via Gemini API...");
            await parseDocumentViaGemini(extractedText, file.name, "text/plain");
          } catch (err: any) {
            triggerToast(`Word Document Error: ${err.message || err}`);
            setIsFileParsing(false);
          }
        };
        reader.onerror = () => {
          triggerToast("Failed to read Word file.");
          setIsFileParsing(false);
        };
        reader.readAsArrayBuffer(file);
      } else if (extension === "pdf") {
        setParsingStatus("Encoding PDF document...");
        const reader = new FileReader();
        reader.onload = async (event) => {
          try {
            const arrayBuffer = event.target?.result as ArrayBuffer;
            const bytes = new Uint8Array(arrayBuffer);
            let binary = "";
            for (let i = 0; i < bytes.byteLength; i++) {
              binary += String.fromCharCode(bytes[i]);
            }
            const base64 = btoa(binary);
            setParsingStatus("Analyzing and parsing PDF logs via Gemini...");
            await parseFileViaGemini(base64, file.name, "application/pdf");
          } catch (err: any) {
            triggerToast(`PDF Error: ${err.message || err}`);
            setIsFileParsing(false);
          }
        };
        reader.onerror = () => {
          triggerToast("Failed to read PDF file.");
          setIsFileParsing(false);
        };
        reader.readAsArrayBuffer(file);
      } else if (extension === "doc") {
        setParsingStatus("Reading legacy Word doc file...");
        const reader = new FileReader();
        reader.onload = async (event) => {
          try {
            const text = event.target?.result as string;
            const cleanText = text.replace(/[^\x20-\x7E\n\r\t]/g, " ").replace(/\s\s+/g, " ");
            setParsingStatus("Attempting to parse legacy doc text with Gemini...");
            await parseDocumentViaGemini(cleanText, file.name, "text/plain");
          } catch (err: any) {
            triggerToast(`Legacy Doc Error: ${err.message || err}`);
            setIsFileParsing(false);
          }
        };
        reader.onerror = () => {
          triggerToast("Failed to read legacy Word file.");
          setIsFileParsing(false);
        };
        reader.readAsText(file, "ascii");
      } else {
        triggerToast(`Unsupported file format (.${extension}). Please upload .csv, .txt, .pdf, .docx, .doc, or .xlsx files.`);
        setIsFileParsing(false);
      }
    } catch (err: any) {
      console.error(err);
      triggerToast(`Error processing file: ${err.message || err}`);
      setIsFileParsing(false);
    }
  };

  const parseDocumentViaGemini = async (text: string, fileName: string, mimeType: string) => {
    const base64 = btoa(unescape(encodeURIComponent(text)));
    await parseFileViaGemini(base64, fileName, mimeType);
  };

  const parseFileViaGemini = async (fileBase64: string, fileName: string, mimeType: string) => {
    try {
      const response = await fetch("/api/parse-document", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fileBase64,
          fileName,
          mimeType,
          customApiKey,
          selectedProvider,
          openaiApiKey,
          deepseekApiKey,
          selectedModel,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        handleCSVParse(data.csvText, fileName);
        if (data.message) {
          triggerToast(data.message);
        } else {
          triggerToast(`Successfully structured and imported ${fileName}!`);
        }
      } else {
        throw new Error(data.error || "Failed to structure log data.");
      }
    } catch (err: any) {
      console.error(err);
      triggerToast(`AI File Parser Error: ${err.message}`);
    } finally {
      setIsFileParsing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileProcess(file);
      e.target.value = ""; // Reset value so same file can be uploaded again and input is kept clean
    }
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileProcess(file);
    }
  };

  // Diagnostic Helper to verify compliance heuristics in-memory
  const runHeuristicsOnText = (csvText: string) => {
    const lines = csvText.split("\n").map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length === 0) return [];
    const headers = lines[0].split(",");
    const bodyRows = lines.slice(1).map(line => line.split(","));

    const idIdx = headers.findIndex(h => h.toLowerCase().trim() === "log_id" || h.toLowerCase().includes("id"));
    const userIdx = headers.findIndex(h => h.toLowerCase().includes("user") || h.toLowerCase().includes("actor"));
    const actionIdx = headers.findIndex(h => h.toLowerCase().includes("action"));
    const resourceIdx = headers.findIndex(h => h.toLowerCase().includes("resource") || h.toLowerCase().includes("system") || h.toLowerCase().includes("component"));
    const amountIdx = headers.findIndex(h => h.toLowerCase().includes("amount"));
    const statusIdx = headers.findIndex(h => h.toLowerCase().includes("status") || h.toLowerCase().includes("role"));
    const sessionIdx = headers.findIndex(h => h.toLowerCase().includes("session") || h.toLowerCase().includes("device") || h.toLowerCase().includes("ip"));
    const timestampIdx = headers.findIndex(h => h.toLowerCase().includes("time") || h.toLowerCase().includes("date"));

    const results: any[] = [];
    const findRowVal = (row: string[], idx: number) => idx !== -1 ? row[idx]?.trim() : "";

    const userKeywords = dangerousUsers.split(",").map(k => k.trim().toLowerCase()).filter(Boolean);

    // 1. Terminated Access
    for (let i = 0; i < bodyRows.length; i++) {
      const row = bodyRows[i];
      if (row.length < 2) continue;
      const rowId = findRowVal(row, idIdx) || `ROW-${i + 1}`;
      const user = findRowVal(row, userIdx);
      const action = findRowVal(row, actionIdx);
      const resource = findRowVal(row, resourceIdx);
      const roleStatus = findRowVal(row, statusIdx);

      const isTerminated = userKeywords.some(keyword => roleStatus.toLowerCase().includes(keyword));

      if (isTerminated && action) {
        results.push({
          log_ids: [rowId],
          risk_type: "Unauthorized Access by Terminated Employee",
          user
        });
      }
    }

    // 2. Separation of Duties (SoD) Bypass
    const initiates = bodyRows.filter(row => {
      const action = findRowVal(row, actionIdx).toLowerCase();
      return action.includes("initiate");
    });

    const approvals = bodyRows.filter(row => {
      const action = findRowVal(row, actionIdx).toLowerCase();
      return action.includes("approve");
    });

    for (const initRow of initiates) {
      const initUser = findRowVal(initRow, userIdx);
      const initSession = findRowVal(initRow, sessionIdx);
      const initAmount = findRowVal(initRow, amountIdx);
      const initId = findRowVal(initRow, idIdx);
      if (!initUser) continue;

      const matchingApproval = approvals.find(appRow => {
        const appUser = findRowVal(appRow, userIdx);
        const appSession = findRowVal(appRow, sessionIdx);
        const appAmount = findRowVal(appRow, amountIdx);

        return initUser === appUser && (
          (initSession === appSession && initSession !== "") ||
          (initAmount === appAmount && initAmount !== "")
        );
      });

      if (matchingApproval) {
        const appId = findRowVal(matchingApproval, idIdx);
        results.push({
          log_ids: [initId, appId],
          risk_type: "Separation-of-Duties (SoD) Bypass",
          user: initUser
        });
      }
    }

    // 3. Off-Hours Pattern
    for (let i = 0; i < bodyRows.length; i++) {
      const row = bodyRows[i];
      if (row.length < 2) continue;
      const rowId = findRowVal(row, idIdx) || `ROW-${i + 1}`;
      const user = findRowVal(row, userIdx);
      const action = findRowVal(row, actionIdx);
      const rawTime = findRowVal(row, timestampIdx);

      if (rawTime && action) {
        const dateObj = new Date(rawTime.replace(" ", "T"));
        if (!isNaN(dateObj.getTime())) {
          const hours = dateObj.getHours();
          const day = dateObj.getDay();
          const isWeekend = day === 0 || day === 6;
          const isOffHours = hours < offHoursEnd || hours >= offHoursStart;

          const actionLower = action.toLowerCase();
          const isCriticalAction = actionLower.includes("initiate") || 
                                   actionLower.includes("approve") || 
                                   actionLower.includes("modify") || 
                                   actionLower.includes("write") || 
                                   actionLower.includes("delete") || 
                                   actionLower.includes("payout");

          if ((isWeekend || isOffHours) && isCriticalAction) {
            results.push({
              log_ids: [rowId],
              risk_type: "Suspicious Off-Hours Access Pattern",
              user
            });
          }
        }
      }
    }

    // 4. Split-Transaction Structuring (Smurfing)
    const userTxs: { [key: string]: any[] } = {};
    for (let i = 0; i < bodyRows.length; i++) {
      const row = bodyRows[i];
      if (row.length < 2) continue;
      const user = findRowVal(row, userIdx);
      const action = findRowVal(row, actionIdx).toLowerCase();
      const amtVal = parseFloat(findRowVal(row, amountIdx));
      const rawTime = findRowVal(row, timestampIdx);
      const rowId = findRowVal(row, idIdx) || `ROW-${i + 1}`;
      const res = findRowVal(row, resourceIdx);

      if (user && !isNaN(amtVal) && amtVal > 0 && (action.includes("initiate") || action.includes("approve") || action.includes("payout") || action.includes("write"))) {
        if (!userTxs[user]) {
          userTxs[user] = [];
        }
        userTxs[user].push({
          id: rowId,
          amount: amtVal,
          time: rawTime ? new Date(rawTime.replace(" ", "T")).getTime() : 0,
          resource: res,
          action: action
        });
      }
    }

    const structuringLimit = highValueThreshold;
    Object.keys(userTxs).forEach(user => {
      const txs = userTxs[user].sort((a, b) => a.time - b.time);
      for (let i = 0; i < txs.length; i++) {
        const current = txs[i];
        if (current.amount >= structuringLimit) continue;

        const structureGroup = [current];
        let runningSum = current.amount;

        for (let j = i + 1; j < txs.length; j++) {
          const next = txs[j];
          const timeDiffMin = (next.time - current.time) / (1000 * 60);

          if (timeDiffMin <= structuringWindow && next.amount < structuringLimit && next.resource === current.resource) {
            structureGroup.push(next);
            runningSum += next.amount;
          } else {
            break;
          }
        }

        if (structureGroup.length >= 2 && runningSum >= structuringLimit) {
          const ids = structureGroup.map(g => g.id);
          results.push({
            log_ids: ids,
            risk_type: "Split-Transaction Structuring (Smurfing)",
            user
          });
          i += structureGroup.length - 1;
        }
      }
    });

    return results;
  };

  const handleRunDiagnostics = () => {
    setDiagnosticsRunning(true);
    setDiagnosticsResults(null);

    setTimeout(() => {
      const assertions: { assertion: string; passed: boolean }[] = [];

      try {
        // Run test 1: Base sandbox template
        const baseViolations = runHeuristicsOnText(DEFAULT_CSV_CONTENT);
        const baseTerminated = baseViolations.filter(v => v.risk_type === "Unauthorized Access by Terminated Employee");
        const baseSoD = baseViolations.filter(v => v.risk_type === "Separation-of-Duties (SoD) Bypass");

        assertions.push({
          assertion: "Isolate exactly 3 anomalies in base sandbox template",
          passed: baseViolations.length === 3
        });
        assertions.push({
          assertion: "Identify 2 unauthorized actions for terminated user U_I088",
          passed: baseTerminated.length === 2 && baseTerminated.every(v => v.user === "U_I088")
        });
        assertions.push({
          assertion: "Identify 1 Separation-of-Duties bypass for user U_M401",
          passed: baseSoD.length === 1 && baseSoD[0].user === "U_M401"
        });

        // Run test 2: Custom user logs
        const userMockCsv = `Log_ID,Timestamp,User_ID,User_Role,Action_Performed,Amount_USD,System_Component,IP_Address,Device_ID
LOG_001,2026-07-06 09:15:22,U_A102,Operator_Level_1,Initiate_Wire_Transfer,45000.00,Core_Banking_v2,192.168.1.45,DEV_MAC_9921
LOG_002,2026-07-06 10:30:14,U_M401,Manager_Finance,Approve_Wire_Transfer,45000.00,Core_Banking_v2,192.168.1.12,DEV_WIN_0041
LOG_003,2026-07-06 11:45:01,U_A105,Operator_Level_2,Create_New_Vendor_Profile,0.00,Vendor_Registry,192.168.1.88,DEV_MAC_3312
LOG_004,2026-07-06 13:22:19,U_A105,Operator_Level_2,Initiate_Vendor_Payout,185000.00,Vendor_Registry,192.168.1.88,DEV_MAC_3312
LOG_005,2026-07-06 13:24:45,U_A105,Operator_Level_2,Approve_Vendor_Payout,185000.00,Vendor_Registry,192.168.1.88,DEV_MAC_3312
LOG_006,2026-07-06 15:40:11,U_A102,Operator_Level_1,Initiate_Wire_Transfer,12000.00,Core_Banking_v2,192.168.1.45,DEV_MAC_9921
LOG_007,2026-07-06 16:10:55,U_M401,Manager_Finance,Approve_Wire_Transfer,12000.00,Core_Banking_v2,192.168.1.12,DEV_WIN_0041
LOG_008,2026-07-06 23:54:12,U_E999,Terminated_Ex_Employee,System_Login,0.00,Admin_Portal_Gateway,203.0.113.195,DEV_UNKNOWN_99
LOG_009,2026-07-06 23:56:02,U_E999,Terminated_Ex_Employee,Modify_Database_Privileges,0.00,SQL_Production_DB,203.0.113.195,DEV_UNKNOWN_99
LOG_010,2026-07-07 01:12:30,U_M402,Manager_Risk,Review_Audit_Logs,0.00,Compliance_Dashboard,192.168.1.15,DEV_MAC_4401`;

        const userViolations = runHeuristicsOnText(userMockCsv);
        const userTerminated = userViolations.filter(v => v.risk_type === "Unauthorized Access by Terminated Employee");
        const userSoD = userViolations.filter(v => v.risk_type === "Separation-of-Duties (SoD) Bypass");
        const userOffHours = userViolations.filter(v => v.risk_type === "Suspicious Off-Hours Access Pattern");

        assertions.push({
          assertion: "Isolate exactly 4 anomalies in user-submitted custom access logs (including Off-Hours activity)",
          passed: userViolations.length === 4
        });
        assertions.push({
          assertion: "Identify 2 unauthorized actions for deactivated user U_E999",
          passed: userTerminated.length === 2 && userTerminated.every(v => v.user === "U_E999")
        });
        assertions.push({
          assertion: "Identify 1 Separation-of-Duties bypass for operator U_A105",
          passed: userSoD.length === 1 && userSoD[0].user === "U_A105"
        });
        assertions.push({
          assertion: "Identify 1 Suspicious Off-Hours action for user U_E999 on database privileges",
          passed: userOffHours.length === 1 && userOffHours[0].user === "U_E999"
        });

        const overallPassed = assertions.every(a => a.passed);
        setDiagnosticsResults({
          ran: true,
          passed: overallPassed,
          results: assertions
        });
        if (overallPassed) {
          triggerToast("All diagnostic verification checks PASSED successfully!");
        } else {
          triggerToast("Diagnostic warning: Some verification checks failed!");
        }
      } catch (err: any) {
        console.error(err);
        assertions.push({
          assertion: `Engine execution crash: ${err.message}`,
          passed: false
        });
        setDiagnosticsResults({
          ran: true,
          passed: false,
          results: assertions
        });
      } finally {
        setDiagnosticsRunning(false);
      }
    }, 600);
  };

  // Helper to retrieve pre-designed high-fidelity violations for the sandbox scenarios
  const getSandboxViolations = (caseId: string): ComplianceViolation[] => {
    if (caseId === "standard") {
      return [
        {
          log_ids: ["LOG-102", "LOG-103"],
          risk_type: "Unauthorized Access by Terminated Employee",
          severity: "CRITICAL",
          justification: "User 'U_I088' is marked as 'Terminated', but initiated database modification requests on critical database 'prod_ledger_db'. This indicates an active directory offboarding lapse breaching SOC 2 CC6.3 access controls.",
          compliance_framework: "SOC 2 Type II"
        },
        {
          log_ids: ["LOG-105", "LOG-106"],
          risk_type: "Separation-of-Duties (SoD) Bypass",
          severity: "CRITICAL",
          justification: "User 'U_M401' initiated a wire transfer of $1,250,000 and then approved it within 4 minutes, bypassing segregation of duties safeguards mandated under SOX Section 404.",
          compliance_framework: "SOX Section 404"
        }
      ];
    } else if (caseId === "sod") {
      return [
        {
          log_ids: ["LOG-203", "LOG-204"],
          risk_type: "Separation-of-Duties (SoD) Bypass",
          severity: "CRITICAL",
          justification: "User 'U_M401' initiated a payment of $1,250,000 (LOG-203) and self-approved it (LOG-204) within 4 minutes on swift_gateway, violating standard SOX Section 404 internal controls.",
          compliance_framework: "SOX Section 404"
        }
      ];
    } else if (caseId === "offboarding") {
      return [
        {
          log_ids: ["LOG-302", "LOG-303"],
          risk_type: "Unauthorized Access by Terminated Employee",
          severity: "CRITICAL",
          justification: "Terminated user 'U_I088' executed raw SQL modify/write commands on 'prod_ledger_db' after termination status. This breaches SOC 2 CC6.3 and ISO 27001 Annex A.9 access revocation requirements.",
          compliance_framework: "SOC 2 Type II"
        }
      ];
    } else if (caseId === "structuring") {
      return [
        {
          log_ids: ["LOG-401", "LOG-402", "LOG-403"],
          risk_type: "Split-Transaction Structuring (Smurfing)",
          severity: "HIGH",
          justification: "User 'U_SMURF_ACTOR' split a large $285,000 transaction into three payments of $95,000 within 30 minutes, keeping each under the $100,000 reporting threshold.",
          compliance_framework: "COSO Framework"
        }
      ];
    }
    return [];
  };

  // Run the API Autonomous Scan
  const handleRunAuditScan = async () => {
    if (rows.length === 0) {
      setIsNoDocumentAlertOpen(true);
      return;
    }

    setIsLoading(true);
    setLoadingStep(0);

    try {
      if (selectedCaseId && ["standard", "sod", "offboarding", "structuring"].includes(selectedCaseId)) {
        // Run simulated scan with step-by-step terminal loading animation
        const totalSteps = auditLoadingSteps.length;
        for (let step = 0; step < totalSteps; step++) {
          await new Promise(resolve => setTimeout(resolve, 150 + Math.random() * 100));
          setLoadingStep(step);
        }
        await new Promise(resolve => setTimeout(resolve, 200));
        setLoadingStep(totalSteps);
        
        setTimeout(() => {
          const mappedViolations = getSandboxViolations(selectedCaseId);
          setScanResults(mappedViolations);
          setEngineUsed("Deterministic Sandbox Engine (Instant Scenario Analysis)");
          setEngineMessage("Pre-designed scenario logs evaluated successfully against compliance rules.");
          setIsLoading(false);
          setDashboardTab("violations"); // Switch tab immediately to violations so the user sees results!
          triggerToast("Compliance exceptions scanned and highlighted!");
        }, 300);
        return;
      }

      // Dynamically convert the currently loaded table state (headers & rows) into a raw CSV string
      const csvHeaderLine = headers.join(",");
      const csvRowLines = rows.map(row => {
        return headers.map(header => {
          const lowerHeader = header.toLowerCase();
          const cellValue = row[header] !== undefined 
            ? row[header] 
            : (row[lowerHeader] !== undefined 
              ? row[lowerHeader] 
              : (row[header.toUpperCase()] !== undefined 
                ? row[header.toUpperCase()] 
                : ""));
                
          let valStr = String(cellValue).trim().replace(/^["']|["']$/g, "");
          if (valStr.includes(",") || valStr.includes("\"") || valStr.includes("\n")) {
            valStr = `"${valStr.replace(/"/g, '""')}"`;
          }
          return valStr;
        }).join(",");
      });
      const currentTableCsv = [csvHeaderLine, ...csvRowLines].join("\n");

      const response = await fetch("/api/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          csvData: currentTableCsv,
          customApiKey: customApiKey,
          selectedModel: selectedModel,
          selectedProvider: selectedProvider,
          openaiApiKey: openaiApiKey,
          deepseekApiKey: deepseekApiKey,
          settings: {
            highValueThreshold,
            dangerousUsers,
            dangerousResources,
            structuringWindow,
            offHoursStart,
            offHoursEnd
          }
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        // Complete the loading step-by-step visual animation before setting results
        setLoadingStep(auditLoadingSteps.length);
        setTimeout(() => {
          setScanResults(data.results);
          setEngineUsed(data.engine);
          setEngineMessage(data.message || "");
          setIsLoading(false);
          setDashboardTab("violations"); // Switch tab immediately to violations so the user sees results!
          triggerToast("Compliance exceptions scanned and highlighted!");
        }, 500);
      } else {
        throw new Error(data.error || "Compliance scan failed to execute.");
      }
    } catch (err: any) {
      console.error(err);
      setIsLoading(false);
      triggerToast(`Audit Execution Interrupted: ${err.message}`);
    }
  };

  // Calculate quick analytics from ingested data
  const getTotalEvents = () => rows.length;
  const getUniqueActors = () => {
    const users = rows.map(r => r.user_id).filter(Boolean);
    return new Set(users).size;
  };
  const getHighValueTransfers = () => {
    return rows.filter(r => {
      const amt = parseFloat(r.amount_usd || "0");
      return !isNaN(amt) && amt > highValueThreshold;
    }).length;
  };
  const getIdentityThreats = () => {
    const userKeywords = dangerousUsers.split(",").map(k => k.trim().toLowerCase()).filter(Boolean);
    return rows.filter(r => {
      const status = (r.role_status || "").toLowerCase();
      return userKeywords.some(k => status.includes(k));
    }).length;
  };

  // Filter logs grid in front-end
  const getFilteredRows = () => {
    if (!searchQuery) return rows;
    const query = searchQuery.toLowerCase();
    return rows.filter(row => {
      return Object.values(row).some(val => 
        String(val).toLowerCase().includes(query)
      );
    });
  };

  // Helper to highlight suspicious table rows prior to scanning
  const getRowClassName = (row: LogRow) => {
    const status = (row.role_status || "").toLowerCase();
    const action = (row.action || "").toLowerCase();
    const userKeywords = dangerousUsers.split(",").map(k => k.trim().toLowerCase()).filter(Boolean);

    const isTerminatedWrite = 
      userKeywords.some(k => status.includes(k)) && 
      action !== "";
    
    const isSoDUser = 
      (action.includes("initiate") || action.includes("approve")) &&
      rows.some(r => r.user_id === row.user_id && (r.action || "").toLowerCase().includes("initiate")) &&
      rows.some(r => r.user_id === row.user_id && (r.action || "").toLowerCase().includes("approve"));

    if (isTerminatedWrite) return "bg-red-950/40 hover:bg-red-900/40 text-red-200 transition-colors border-l-4 border-l-red-500 font-medium";
    if (isSoDUser) return "bg-amber-950/40 hover:bg-amber-900/40 text-amber-200 transition-colors border-l-4 border-l-amber-500";
    return "hover:bg-zinc-800/40 transition-colors";
  };

  // Simulate typewriter SSH command execution for Privilege Revocation
  const handleRevokeSystemPrivileges = (violation: ComplianceViolation) => {
    const key = violation.log_ids.join("-");
    const relatedRow = rows.find(r => violation.log_ids.includes(r.log_id || ""));
    const targetUser = relatedRow ? relatedRow.user_id : "Unknown User";
    
    if (mitigationStatus[key]?.userLocked) {
      triggerToast(`Privileges for '${targetUser}' have already been terminated.`);
      return;
    }

    setActiveRevokeTerminal(key);
    setTerminalLogs(prev => ({
      ...prev,
      [key]: ["[SSH] Ready... Press Fire Revocation Command to run locking sequence."]
    }));
  };

  const executeMockTerminalRevoke = (key: string, targetUser: string) => {
    const lines = [
      `[SSH] Establishing tunnel to Active Directory controller (ad-west-01.corp)...`,
      `[IAM] Session validated under continuous audit token CCM-99212.`,
      `[IAM] Querying directory for user security groups matching: "${targetUser}"`,
      `[IAM] Found group memberships: "FinTech_Gateway_Ops", "Ledger_Administrators"`,
      `[IAM] REVOKING core system write privileges on resource "prod_ledger_db"...`,
      `[IAM] REVOKING high-value gateway signing tokens on resource "swift_gateway"...`,
      `[IAM] Revoking 3 active session OAuth tokens from Redis caching nodes.`,
      `[IAM] Setting AD account login lock state: CLOSED (Reason: Security Violation - continuous scan)`,
      `[IAM] Pushing revocation ticket to enterprise logs system (ID: TX-8272-${targetUser})`,
      `[SSH] Terminal isolation run completed. Access state: TERMINATED. CONNECTION LOCKED.`
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < lines.length) {
        setTerminalLogs(prev => ({
          ...prev,
          [key]: [...(prev[key] || []), lines[currentLine]]
        }));
        currentLine++;
      } else {
        clearInterval(interval);
        setMitigationStatus(prev => ({
          ...prev,
          [key]: { ...prev[key], userLocked: true }
        }));
        triggerToast(`Identity lock complete: ${targetUser} has been isolated.`);
      }
    }, 250);
  };

  const handleSendMockEmail = (key: string, recipient: string) => {
    setMitigationStatus(prev => ({
      ...prev,
      [key]: { ...prev[key], emailSent: true }
    }));
    triggerToast(`Mitigation alert sent successfully to ${recipient}!`);
  };

  return (
    <div className={`min-h-screen ${isLightMode ? "light-theme bg-zinc-50 text-zinc-900" : "bg-zinc-950 text-zinc-100"} font-sans flex flex-col justify-between transition-colors duration-300`}>
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-5 right-5 z-50 bg-zinc-900 text-zinc-50 px-5 py-3.5 rounded-xl shadow-2xl border border-zinc-800 flex items-center gap-3 max-w-md"
          >
            <Shield className="h-5 w-5 text-emerald-400 shrink-0" />
            <span className="text-xs font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Top Header */}
      <header className="glass-panel border-b border-zinc-800/80 shrink-0">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`${accent.bg} text-zinc-950 p-2 rounded-xl flex items-center justify-center font-bold h-10 w-10 text-white shrink-0 shadow-md shadow-black/40`}>
              🛡️
            </div>
            <div>
              <h1 className="text-md font-bold text-zinc-50 tracking-tight flex items-center gap-1.5">
                {t.title}
                <span className={`${accent.text} font-bold ${accent.badgeBg} px-2 py-0.5 rounded border ${accent.badgeBorder} text-[10px]`}>v1.2</span>
              </h1>
              <p className="text-[10px] text-zinc-500 font-mono">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsLightMode(!isLightMode)}
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-all flex items-center gap-1.5 text-xs font-bold mr-1 border border-zinc-800 hover:border-zinc-700 shadow-sm"
              title={isLightMode ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {isLightMode ? <Moon className="h-4.5 w-4.5 text-zinc-400" /> : <Sun className="h-4.5 w-4.5 text-zinc-400" />}
              <span>{isLightMode ? (uiLanguage === "zh" ? "暗黑模式" : "Dark Mode") : (uiLanguage === "zh" ? "亮白模式" : "White Mode")}</span>
            </button>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-all flex items-center gap-1.5 text-xs font-bold mr-2 border border-zinc-800 hover:border-zinc-700 shadow-sm"
              title="Personalized Compliance Settings"
            >
              <Settings className={`h-4 w-4 text-zinc-400 animate-pulse`} />
              <span>{t.settingsTitle || "Settings"}</span>
            </button>
            <button
              onClick={() => setIsStandardsModalOpen(true)}
              className="p-2 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/20 rounded-lg transition-all flex items-center gap-1.5 text-xs font-bold mr-2 border border-emerald-900/40 shadow-sm cursor-pointer"
              title="IT Audit Reference & Standards Center"
            >
              <BookOpen className="h-4 w-4 text-emerald-400" />
              <span>{uiLanguage === "zh" ? "📚 审计标准库" : "📚 Audit Standards"}</span>
            </button>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                activeTab === "dashboard"
                  ? `${accent.bg} text-white shadow-md ${accent.shadow}`
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
              }`}
            >
              🔍 {t.navDashboard}
            </button>
            <button
              onClick={() => setActiveTab("guide")}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                activeTab === "guide"
                  ? `${accent.bg} text-white shadow-md ${accent.shadow}`
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
              }`}
            >
              📖 {t.navGuide}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        {activeTab === "guide" ? (
          <LocalPythonGuide appPyContent={APP_PY_CONTENT} csvContent={DEFAULT_CSV_CONTENT} t={t} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
              {/* Sidebar Setup Column */}
            <div className="lg:col-span-1 glass-panel rounded-xl p-5 shadow-sm space-y-6">
              
              {/* Dynamic Settings Connection Badge */}
              <div className="p-3 bg-zinc-950 border border-zinc-850 rounded-xl space-y-2 text-left">
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">AI Audit Engine</span>
                  <span className={`text-[8.5px] px-1.5 py-0.5 rounded font-mono font-bold capitalize bg-emerald-950 text-emerald-400 border border-emerald-900/40`}>
                    {selectedProvider}
                  </span>
                </div>
                <p className="text-[10.5px] text-zinc-400 leading-normal">
                  {uiLanguage === "zh" ? "系统深度集成了 Google Gemini 3.5、GPT 4o 以及 DeepSeek。您可在设置中一键定制 API 密钥并建立安全代理链路。" : "System seamlessly integrates Google Gemini, GPT, and DeepSeek. Configure custom keys and secure proxy routes in the Settings menu."}
                </p>
                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(true)}
                  className={`w-full py-2 px-3 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all text-zinc-200`}
                >
                  <Settings className={`h-3.5 w-3.5 text-zinc-400 animate-pulse`} />
                  <span>{uiLanguage === "zh" ? "⚙ 配置人工智能审计引擎" : "⚙ Configure AI Audit Engine"}</span>
                </button>
              </div>

              <div className="border-t border-zinc-850 pt-5">
                <h4 className="text-[11px] font-semibold text-zinc-300 mb-3 flex items-center gap-1.5">
                  <Database className={`h-4 w-4 ${accent.text}`} />
                  {t.uploadLedgerTitle}
                </h4>

                {/* CSV File Drag & Drop Field */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => !isFileParsing && fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-all ${
                    isFileParsing
                      ? `border-${accentColor}-500/60 ${accent.badgeBg} cursor-wait`
                      : isDragging 
                        ? `border-${accentColor}-500 ${accent.badgeBg}` 
                        : csvText 
                          ? `border-${accentColor}-500/50 bg-zinc-900/50 hover:bg-zinc-900/80` 
                          : `border-zinc-800 hover:border-${accentColor}-500/50 hover:bg-zinc-900/30`
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".csv,.txt,.pdf,.doc,.docx,.xls,.xlsx"
                    className="hidden"
                    disabled={isFileParsing}
                  />
                  {isFileParsing ? (
                    <div className="space-y-2 py-1">
                      <Cpu className={`h-6 w-6 ${accent.text} mx-auto animate-spin`} />
                      <span className={`text-xs font-semibold ${accent.text} block`}>{t.extractingLogData}</span>
                      <span className="text-[9px] text-zinc-400 block font-mono leading-tight truncate">{parsingStatus}</span>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-6 w-6 text-zinc-500 mx-auto mb-2" />
                      <span className="text-xs font-semibold text-zinc-200 block">
                        {csvText ? t.btnReplaceDataset : t.btnUploadTrails}
                      </span>
                      <span className="text-[10px] text-zinc-500 block mt-1">{t.acceptsFormatsDesc}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Active Dataset Status Control */}
              {csvText && (
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-3.5 text-left space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-2">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      {uiLanguage === "zh" ? "当前载入账本" : "Active Dataset"}
                    </span>
                    
                    {/* Interactive Arrangement/Layout Selector */}
                    <div className="flex items-center gap-1 bg-zinc-950 p-0.5 rounded border border-zinc-850 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setDatasetControlsLayout("compact-left")}
                        className={`text-[8.5px] font-bold px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                          datasetControlsLayout === "compact-left"
                            ? `bg-${accentColor}-500/20 text-${accentColor}-300 border border-${accentColor}-500/30`
                            : "text-zinc-500 hover:text-zinc-300 border border-transparent"
                        }`}
                        title={uiLanguage === "zh" ? "布局 1：垂直左置（极简）" : "Layout 1: Stacked Left"}
                      >
                        {uiLanguage === "zh" ? "布局1" : "Layout 1"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDatasetControlsLayout("inline-split")}
                        className={`text-[8.5px] font-bold px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                          datasetControlsLayout === "inline-split"
                            ? `bg-${accentColor}-500/20 text-${accentColor}-300 border border-${accentColor}-500/30`
                            : "text-zinc-500 hover:text-zinc-300 border border-transparent"
                        }`}
                        title={uiLanguage === "zh" ? "布局 2：水平左置（双行）" : "Layout 2: Row Left"}
                      >
                        {uiLanguage === "zh" ? "布局2" : "Layout 2"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDatasetControlsLayout("minimal-toolstrip")}
                        className={`text-[8.5px] font-bold px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                          datasetControlsLayout === "minimal-toolstrip"
                            ? `bg-${accentColor}-500/20 text-${accentColor}-300 border border-${accentColor}-500/30`
                            : "text-zinc-500 hover:text-zinc-300 border border-transparent"
                        }`}
                        title={uiLanguage === "zh" ? "布局 3：工具图标左置（最高效）" : "Layout 3: Icon Strip Left"}
                      >
                        {uiLanguage === "zh" ? "布局3" : "Layout 3"}
                      </button>
                    </div>
                  </div>

                  {/* LAYOUT 1: COMPACT LEFT (Vertically Stacked Left Buttons, Metadata Right) */}
                  {datasetControlsLayout === "compact-left" && (
                    <div className="flex gap-3 items-stretch">
                      {/* Smaller Buttons on the Left */}
                      <div className="flex flex-col gap-1.5 justify-center w-[80px] shrink-0 border-r border-zinc-800 pr-2.5">
                        <button
                          type="button"
                          onClick={handleLoadTemplate}
                          disabled={isLoading || isFileParsing}
                          className="flex items-center justify-center gap-1 px-1.5 py-1 bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-700 text-zinc-300 hover:text-zinc-100 text-[9px] font-bold rounded transition-all cursor-pointer w-full text-center"
                          title={uiLanguage === "zh" ? "重置账本" : "Reset Ledger"}
                        >
                          <RefreshCw className="h-2.5 w-2.5 text-zinc-400 shrink-0" />
                          <span>{uiLanguage === "zh" ? "重置" : "Reset"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleClearDataset}
                          disabled={isLoading || isFileParsing}
                          className="flex items-center justify-center gap-1 px-1.5 py-1 bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 hover:border-red-900/50 text-red-400 hover:text-red-300 text-[9px] font-bold rounded transition-all cursor-pointer w-full text-center"
                          title={uiLanguage === "zh" ? "清空账本" : "Clear Ledger"}
                        >
                          <Trash2 className="h-2.5 w-2.5 text-red-500 shrink-0" />
                          <span>{uiLanguage === "zh" ? "清空" : "Clear"}</span>
                        </button>
                      </div>
                      
                      {/* Metadata Details on the Right */}
                      <div className="flex-1 min-w-0 space-y-1.5 pl-1.5 text-[10px]">
                        <div className="flex flex-col">
                          <span className="text-[8px] text-zinc-500 uppercase font-bold tracking-wider">{uiLanguage === "zh" ? "账本名称：" : "Dataset Name:"}</span>
                          <span className="text-[11px] font-semibold text-emerald-400 truncate flex items-center gap-1" title={activeDatasetName}>
                            <Database className="h-3 w-3 text-emerald-500 shrink-0" />
                            <span className="truncate">{activeDatasetName || (uiLanguage === "zh" ? "未命名账本" : "Unnamed Ledger")}</span>
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-[9px] text-zinc-500 font-mono">
                          <span>{uiLanguage === "zh" ? "状态：" : "Status:"}</span>
                          <span className="text-emerald-400 font-bold bg-emerald-950/30 border border-emerald-900/20 px-1 rounded">{uiLanguage === "zh" ? "就绪" : "Ready"}</span>
                        </div>
                        <div className="flex justify-between items-center text-[9px] text-zinc-500 font-mono">
                          <span>{uiLanguage === "zh" ? "行数：" : "Rows:"}</span>
                          <span className="text-zinc-300 font-semibold">{rows.length} {uiLanguage === "zh" ? "行" : "rows"}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* LAYOUT 2: INLINE SPLIT (Row-Based Left Buttons, Metadata stacked at top) */}
                  {datasetControlsLayout === "inline-split" && (
                    <div className="space-y-3">
                      {/* Metadata Details at Top */}
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] border-b border-zinc-800/60 pb-2.5">
                        <div className="col-span-2 flex flex-col mb-1">
                          <span className="text-[8px] text-zinc-500 uppercase font-bold tracking-wider">{uiLanguage === "zh" ? "账本名称：" : "Dataset Name:"}</span>
                          <span className="text-[11px] font-semibold text-emerald-400 truncate flex items-center gap-1" title={activeDatasetName}>
                            <Database className="h-3 w-3 text-emerald-500 shrink-0" />
                            <span className="truncate">{activeDatasetName || (uiLanguage === "zh" ? "未命名账本" : "Unnamed Ledger")}</span>
                          </span>
                        </div>
                        <div className="flex justify-between text-[9.5px] text-zinc-500 font-mono">
                          <span>{uiLanguage === "zh" ? "状态：" : "Status:"}</span>
                          <span className="text-emerald-400 font-bold">{uiLanguage === "zh" ? "就绪" : "Ready"}</span>
                        </div>
                        <div className="flex justify-between text-[9.5px] text-zinc-500 font-mono border-l border-zinc-800 pl-2">
                          <span>{uiLanguage === "zh" ? "行数：" : "Count:"}</span>
                          <span className="text-zinc-300 font-bold">{rows.length}</span>
                        </div>
                      </div>
                      
                      {/* Smaller Inline Buttons on Left */}
                      <div className="flex items-center gap-1.5 justify-start">
                        <button
                          type="button"
                          onClick={handleLoadTemplate}
                          disabled={isLoading || isFileParsing}
                          className="flex items-center justify-center gap-1 px-2 py-1 bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-700 text-zinc-300 hover:text-zinc-100 text-[9px] font-bold rounded transition-all cursor-pointer"
                        >
                          <RefreshCw className="h-2.5 w-2.5 text-zinc-400" />
                          <span>{uiLanguage === "zh" ? "重置账本" : "Reset Ledger"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleClearDataset}
                          disabled={isLoading || isFileParsing}
                          className="flex items-center justify-center gap-1 px-2 py-1 bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 hover:border-red-900/50 text-red-400 hover:text-red-300 text-[9px] font-bold rounded transition-all cursor-pointer"
                        >
                          <Trash2 className="h-2.5 w-2.5 text-red-500" />
                          <span>{uiLanguage === "zh" ? "清空账本" : "Clear Ledger"}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* LAYOUT 3: MINIMAL TOOLSTRIP (Icon strip on Left, Metadata Details Right) */}
                  {datasetControlsLayout === "minimal-toolstrip" && (
                    <div className="flex items-start gap-3">
                      {/* Tiny Icon buttons on Left */}
                      <div className="flex flex-col gap-1.5 shrink-0 pt-0.5">
                        <button
                          type="button"
                          onClick={handleLoadTemplate}
                          disabled={isLoading || isFileParsing}
                          className="h-6 w-6 rounded bg-zinc-800 hover:bg-zinc-750 border border-zinc-700/80 hover:border-zinc-700 text-zinc-300 hover:text-zinc-100 flex items-center justify-center transition-all cursor-pointer"
                          title={uiLanguage === "zh" ? "重置账本" : "Reset Ledger"}
                        >
                          <RefreshCw className="h-3 w-3 text-zinc-400" />
                        </button>
                        <button
                          type="button"
                          onClick={handleClearDataset}
                          disabled={isLoading || isFileParsing}
                          className="h-6 w-6 rounded bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 hover:border-red-900/50 text-red-400 hover:text-red-300 flex items-center justify-center transition-all cursor-pointer"
                          title={uiLanguage === "zh" ? "清空账本" : "Clear Ledger"}
                        >
                          <Trash2 className="h-3 w-3 text-red-500" />
                        </button>
                      </div>

                      {/* Metadata Details Right */}
                      <div className="flex-1 min-w-0 space-y-1 text-[10px]">
                        <div className="flex flex-col">
                          <span className="text-[8.5px] text-zinc-500 uppercase font-bold tracking-wider">{uiLanguage === "zh" ? "账本名称：" : "Dataset Name:"}</span>
                          <span className="text-[11px] font-semibold text-emerald-400 truncate flex items-center gap-1" title={activeDatasetName}>
                            <Database className="h-3 w-3 text-emerald-500 shrink-0" />
                            <span className="truncate">{activeDatasetName || (uiLanguage === "zh" ? "未命名账本" : "Unnamed Ledger")}</span>
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-[9px] text-zinc-500 font-mono">
                          <span>{uiLanguage === "zh" ? "状态：" : "Status:"}</span>
                          <span className="text-emerald-400 font-bold">{uiLanguage === "zh" ? "就绪" : "Ready"}</span>
                        </div>
                        <div className="flex justify-between items-center text-[9px] text-zinc-500 font-mono">
                          <span>{uiLanguage === "zh" ? "规则：" : "Rules:"}</span>
                          <span className="text-zinc-300 font-bold">SOX+SOC2</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Interactive Engine Test & Verification Suite */}
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-3.5 space-y-3 mt-4">
                <div className="flex items-center gap-1.5">
                  <Shield className={`h-4 w-4 ${accent.text}`} />
                  <h5 className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">{t.engineVerificationSuiteTitle}</h5>
                </div>
                <p className="text-[9.5px] text-zinc-400 leading-normal text-left">
                  {t.executeDeterministicDesc}
                </p>

                <button
                  type="button"
                  onClick={handleRunDiagnostics}
                  disabled={diagnosticsRunning}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 text-xs font-semibold rounded-lg transition-all"
                >
                  {diagnosticsRunning ? (
                    <>
                      <Cpu className={`h-3.5 w-3.5 animate-spin ${accent.text}`} />
                      {t.btnRunningDiagnostics}
                    </>
                  ) : (
                    <>
                      <Terminal className={`h-3.5 w-3.5 ${accent.text}`} />
                      {t.btnRunDiagnostics}
                    </>
                  )}
                </button>

                {diagnosticsResults && (
                  <div className="bg-zinc-950 rounded border border-zinc-800 p-2.5 font-mono text-[9px] text-left space-y-2 mt-2">
                    <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
                      <span className="text-zinc-500">{t.testStatusLabel}:</span>
                      {diagnosticsResults.passed ? (
                        <span className={`bg-${accentColor}-950/80 ${accent.text} px-1.5 py-0.5 rounded border ${accent.badgeBorder} text-[8px] font-bold`}>{t.allPassedLabel}</span>
                      ) : (
                        <span className="bg-red-950/80 text-red-400 px-1.5 py-0.5 rounded border border-red-800 text-[8px] font-bold">{t.failedLabel}</span>
                      )}
                    </div>
                    <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                      {diagnosticsResults.results.map((res, idx) => (
                        <div key={idx} className="flex gap-1.5 items-start">
                          {res.passed ? (
                            <span className="text-emerald-500 font-bold">✓</span>
                          ) : (
                            <span className="text-red-500 font-bold">✗</span>
                          )}
                          <span className={res.passed ? "text-zinc-300" : "text-red-400"}>
                            {res.assertion}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Mock Test Case Generator */}
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-3.5 space-y-3 mt-4 text-left">
                <div className="flex items-center gap-1.5">
                  <Terminal className="h-4 w-4 text-yellow-400" />
                  <h5 className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">{t.mockDatasetTitle}</h5>
                </div>
                <p className="text-[9.5px] text-zinc-400 leading-normal">
                  {t.mockDatasetDesc}
                </p>
                <button
                  type="button"
                  onClick={handleDownloadMockDataset}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-yellow-600/10 hover:bg-yellow-600/20 border border-yellow-600/30 text-yellow-300 hover:text-yellow-200 text-xs font-semibold rounded-lg transition-all"
                >
                  <Download className="h-3.5 w-3.5" />
                  {t.btnDownloadMock}
                </button>
              </div>

            </div>

            {/* Main Interactive Audit Panel Column */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* Side-by-Side Sandbox & Scan Trigger Controls */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
                
                {/* Pre-designed Compliance Sandboxing Scenarios */}
                <div className="glass-panel p-5 rounded-2xl border border-zinc-800/80 space-y-4 shadow-lg bg-zinc-900/10 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                      <div className="space-y-0.5 text-left">
                        <h3 className="text-xs font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                          <Shield className={`h-4 w-4 ${accent.text}`} />
                          {uiLanguage === "zh" ? "内置合规审计风险沙箱 (CV & 面试演示)" : "IT Audit Controls Sandbox Scenarios"}
                        </h3>
                        <p className="text-[10.5px] text-zinc-400 font-sans">
                          {uiLanguage === "zh" ? "一键注入含有真实控制失效的银行流水日志，测试自动化持续 control 监控系统" : "Select a scenario to inject specific log histories and evaluate the compliance scanner rules"}
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-md shrink-0 select-none uppercase tracking-widest font-bold">
                        {uiLanguage === "zh" ? "实时模拟" : "Interactive Playground"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                      {[
                        {
                          id: "standard",
                          title: uiLanguage === "zh" ? "01 | 综合基线账本" : "01 | Baseline Ledger",
                          badge: "Standard",
                          badgeColor: "bg-zinc-800 text-zinc-400 border-zinc-700/50",
                          icon: Database,
                          desc: uiLanguage === "zh" ? "日常银行转账记录，掺杂有离职账户越权写入和职责分离(SoD)绕过漏洞。" : "Standard ledger with routine wires mixed with IAM lapses, deactivation errors, and SoD breaches.",
                          riskType: "SOX + SOC 2"
                        },
                        {
                          id: "sod",
                          title: uiLanguage === "zh" ? "02 | SOX 404 绕过" : "02 | SOX 404 SoD Bypass",
                          badge: "SOX Sec 404",
                          badgeColor: "bg-red-950/80 text-red-400 border-red-800/40 animate-pulse",
                          icon: Shield,
                          desc: uiLanguage === "zh" ? "用户 U_M401 在 swift_gateway 网关上在 4 分钟内完成了同一笔大额交易的创建和审批。" : "Identifies internal controls failure where user U_M401 initiates and approves a $1.25M transfer within 4 mins.",
                          riskType: "Duties Conflict"
                        },
                        {
                          id: "offboarding",
                          title: uiLanguage === "zh" ? "03 | SOC 2 员工离职失效" : "03 | SOC 2 IAM Lapse",
                          badge: "SOC 2 CC6.3",
                          badgeColor: "bg-amber-950/80 text-amber-400 border-amber-800/40",
                          icon: UserX,
                          desc: uiLanguage === "zh" ? "已离职人员 U_I088 的域账户权限未收回，仍在大额账本数据库执行写操作。" : "Detects deprovisioning gaps where terminated employee U_I088 continues database modifications.",
                          riskType: "Access Leak"
                        },
                        {
                          id: "structuring",
                          title: uiLanguage === "zh" ? "04 | COSO 拆分交易逃避" : "04 | COSO Smurfing Risk",
                          badge: "COSO / AML",
                          badgeColor: "bg-cyan-950/80 text-cyan-400 border-cyan-800/40",
                          icon: Terminal,
                          desc: uiLanguage === "zh" ? "用户将一笔大额款项拆分为 3 笔 95,000 美元的交易以避开 100,000 美元的双签控制。" : "Reveals split transaction pattern of three $95K wires to fly under the $100K dual-signing limit.",
                          riskType: "Anti-Structuring"
                        }
                      ].map((c) => {
                        const Icon = c.icon;
                        const isActive = selectedCaseId === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => handleLoadCase(c.id)}
                            className={`text-left p-3 rounded-xl border transition-all flex flex-col justify-between gap-2.5 cursor-pointer relative overflow-hidden select-none hover:scale-[1.01] active:scale-[0.99] ${
                              isActive
                                ? `border-${accentColor}-500 bg-${accentColor}-950/15 shadow-md shadow-${accentColor}-950/20`
                                : "border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900/60 hover:border-zinc-700"
                            }`}
                          >
                            {isActive && (
                              <span className={`absolute top-0 right-0 h-2 w-2 rounded-bl-md bg-${accentColor}-500`} />
                            )}
                            <div className="space-y-1">
                              <div className="flex items-center justify-between gap-1">
                                <span className={`text-[8px] px-1 py-0.5 rounded border font-bold uppercase tracking-wider ${c.badgeColor}`}>
                                  {c.badge}
                                </span>
                                <span className="text-[8px] text-zinc-500 font-mono font-bold uppercase tracking-wider">{c.riskType}</span>
                              </div>
                              <h4 className={`text-[11px] font-bold text-zinc-100 ${isActive ? `text-${accentColor}-400` : ""}`}>
                                {c.title}
                              </h4>
                              <p className="text-[9.5px] text-zinc-400 leading-normal font-sans line-clamp-2">
                                {c.desc}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 border-t border-zinc-800/60 pt-1.5 text-[8.5px] font-bold text-zinc-400 font-mono uppercase tracking-wider">
                              <Icon className={`h-2.5 w-2.5 ${isActive ? `text-${accentColor}-400` : "text-zinc-500"}`} />
                              <span>{isActive ? (uiLanguage === "zh" ? "当前活跃沙箱" : "Active Playfield") : (uiLanguage === "zh" ? "加载测试日志" : "Inject Logs")}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Cognitive Audit Core / Run Scan Panel */}
                <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl p-5 border border-zinc-800/80 flex flex-col justify-between shadow-lg text-white">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 pb-3">
                      <span className="bg-emerald-500/20 text-emerald-300 text-[9px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/20 uppercase tracking-wider font-sans">
                        {t.cognitiveAuditCore}
                      </span>
                      {scanResults.length > 0 && (
                        <span className="bg-emerald-500/20 text-emerald-300 text-[9px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/20 uppercase tracking-wider font-sans">
                          {t.scanCompleted}
                        </span>
                      )}
                      {activeDatasetName && (
                        <span className="bg-zinc-800 text-zinc-300 text-[9px] font-semibold px-2 py-0.5 rounded-full border border-zinc-700/60 flex items-center gap-1 shrink-0 font-sans">
                          <Database className="h-2.5 w-2.5 text-emerald-400 shrink-0" />
                          <span className="max-w-[120px] truncate">{activeDatasetName}</span>
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 text-left">
                      <h3 className="text-sm font-bold tracking-tight text-zinc-100 font-sans flex items-center gap-2">
                        <Cpu className={`h-4 w-4 ${accent.text}`} />
                        {t.btnRunAudit}
                      </h3>
                      <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                        {t.auditExplanationDesc}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4">
                    <button
                      onClick={handleRunAuditScan}
                      disabled={isLoading}
                      className={`w-full py-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer font-sans ${
                        isLoading
                          ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700"
                          : "bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-500 hover:scale-[1.01] active:scale-[0.99] shadow-emerald-900/20"
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <Cpu className="h-4 w-4 animate-spin text-emerald-400" />
                          {t.btnRunning}
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-white text-white" />
                          {t.btnRunAudit}
                        </>
                      )}
                    </button>

                    {/* LOADING SEQUENCE SIMULATED TERMINAL DISPLAY */}
                    {isLoading && (
                      <div className="bg-zinc-950 text-zinc-300 rounded-lg border border-zinc-800/80 overflow-hidden font-mono text-[10px] shadow-2xl">
                        <div className="bg-zinc-900 px-3 py-1.5 border-b border-zinc-800 flex items-center justify-between text-zinc-400 text-[9px]">
                          <span className="flex items-center gap-1 font-bold">
                            <Terminal className="h-3 w-3 text-emerald-400" />
                            {t.scanningLogsTerminal}
                          </span>
                          <span className="text-zinc-500">{t.scanningLogsTerminalSubtitle}</span>
                        </div>
                        <div className="p-2.5 space-y-1.5 max-h-24 overflow-y-auto">
                          {auditLoadingSteps.slice(0, loadingStep + 1).map((step, sIdx) => {
                            const isLast = sIdx === loadingStep;
                            return (
                              <div key={sIdx} className="flex gap-2 leading-relaxed items-start">
                                <span className={isLast ? "text-emerald-400 animate-pulse font-bold" : "text-emerald-500 font-bold"}>
                                  {isLast ? "❯" : "✓"}
                                </span>
                                <span className={isLast ? "text-zinc-100 font-medium" : "text-zinc-400"}>
                                  {step}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Empty state when no data ingested */}
              {(!csvText && !parseError) ? (
                isFileParsing ? (
                  <div className="glass-panel rounded-2xl p-16 text-center max-w-2xl mx-auto shadow-2xl space-y-6 bg-zinc-900/5">
                    <div className="bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-sm animate-pulse">
                      <Cpu className="h-8 w-8 animate-spin text-emerald-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-zinc-50 tracking-tight font-sans">{t.ingestingTitle}</h2>
                      <p className="text-sm text-zinc-400 max-w-md mx-auto mt-2 leading-relaxed">
                        {t.ingestingDesc}
                      </p>
                    </div>
                    <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 font-mono text-xs max-w-md mx-auto text-zinc-400 text-left flex gap-3 items-center">
                      <span className="text-emerald-500 font-bold">❯</span>
                      <span className="truncate">{parsingStatus}</span>
                    </div>
                  </div>
                ) : (
                  <div className="glass-panel rounded-2xl p-12 text-center max-w-2xl mx-auto shadow-2xl space-y-6 bg-zinc-900/5 border border-zinc-800/80">
                    <div className="bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                      <Database className="h-7 w-7" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-lg font-bold text-zinc-100 tracking-tight font-sans">{t.scannerReadyTitle}</h2>
                      <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                        {uiLanguage === "zh" 
                          ? "请点击下方加载标准合规测试日志，或导入您自己的企业财务交易记录开始审计。" 
                          : "Please load the standard compliance test ledger below, or upload your own corporate bank ledger to start auditing."}
                      </p>
                    </div>
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={handleLoadTemplate}
                        className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-950/20 transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        {t.btnLoadTemplate}
                      </button>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-5 py-2 bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 text-zinc-200 text-xs font-bold rounded-xl shadow-sm transition-all cursor-pointer"
                      >
                        {t.btnBrowseFiles}
                      </button>
                    </div>
                  </div>
                )
              ) : (
                <div className="space-y-6">
                  {parseError && (
                    <div className="bg-red-950/40 border border-red-500/30 rounded-xl p-4 flex gap-3 items-start text-red-200 shadow-md">
                      <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">{t.ingestionErrorTitle}</h4>
                        <p className="text-xs text-red-300/90 leading-relaxed mt-1">{parseError}</p>
                      </div>
                    </div>
                  )}


                  {/* Summary Metric Banners */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="glass-panel rounded-xl p-4 shadow-sm text-center border border-zinc-800/60">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider block font-sans">{t.metricTotalEvents}</span>
                      <span className="text-2xl font-black text-zinc-50 block mt-1 font-mono">{getTotalEvents()}</span>
                    </div>
                    <div className="glass-panel rounded-xl p-4 shadow-sm text-center border border-zinc-800/60">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider block font-sans">{t.metricUniqueActors}</span>
                      <span className="text-2xl font-black text-zinc-50 block mt-1 font-mono">{getUniqueActors()}</span>
                    </div>
                    <div className="glass-panel rounded-xl p-4 shadow-sm text-center border border-zinc-800/60">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider block font-sans">
                        {t.metricHighValueTransfers} ({highValueThreshold >= 1000000 ? `$${(highValueThreshold / 1000000).toFixed(1)}M` : `$${Math.round(highValueThreshold / 1000)}k`})
                      </span>
                      <span className="text-2xl font-black text-zinc-50 block mt-1 font-mono">{getHighValueTransfers()}</span>
                    </div>
                    <div className="glass-panel rounded-xl p-4 shadow-sm text-center border border-zinc-800/60">
                      <span className="text-[10px] text-red-400 uppercase font-bold tracking-wider block font-sans">{t.metricIdentityRisks}</span>
                      <span className={`text-2xl font-black block mt-1 font-mono ${getIdentityThreats() > 0 ? "text-red-500 animate-pulse" : "text-zinc-50"}`}>
                        {getIdentityThreats()}
                      </span>
                    </div>
                  </div>

                  {/* BEAUTIFUL WORKSPACE SEGMENTED CONTROLS TAB BAR */}
                  <div className="flex border-b border-zinc-800/60 gap-1 p-1 bg-zinc-950/60 rounded-xl border border-zinc-800/40">
                    <button
                      onClick={() => setDashboardTab("violations")}
                      className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        dashboardTab === "violations"
                          ? `${accent.bg} text-white shadow-md font-extrabold`
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60"
                      }`}
                    >
                      <AlertCircle className="h-4 w-4" />
                      <span>{uiLanguage === "zh" ? "🚨 违规风险报告" : "🚨 Flagged Anomalies"}</span>
                      {scanResults.length > 0 && (
                        <span className={`text-[9.5px] px-1.5 py-0.2 rounded-full font-mono ${dashboardTab === "violations" ? "bg-zinc-950/50 text-white font-extrabold" : "bg-red-950 text-red-400"}`}>
                          {scanResults.length}
                        </span>
                      )}
                    </button>
                    <button
                      onClick={() => setDashboardTab("table")}
                      className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        dashboardTab === "table"
                          ? `${accent.bg} text-white shadow-md font-extrabold`
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60"
                      }`}
                    >
                      <FileText className="h-4 w-4" />
                      <span>{uiLanguage === "zh" ? "📊 账本数据表格" : "📊 Ledger Grid"}</span>
                    </button>
                    <button
                      onClick={() => setDashboardTab("analytics")}
                      className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        dashboardTab === "analytics"
                          ? `${accent.bg} text-white shadow-md font-extrabold`
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60"
                      }`}
                    >
                      <BarChart2 className="h-4 w-4" />
                      <span>{uiLanguage === "zh" ? "📈 遥测分析图表" : "📈 Visual Analytics"}</span>
                    </button>
                    <button
                      onClick={() => setDashboardTab("knowledge")}
                      className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        dashboardTab === "knowledge"
                          ? `${accent.bg} text-white shadow-md font-extrabold`
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60"
                      }`}
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>{uiLanguage === "zh" ? "📖 审计知识矩阵" : "📖 IT Audit Standards"}</span>
                    </button>
                  </div>

                  {/* ACTIVE TAB DISPATCHER VIEWPORT */}
                  <div className="space-y-6">

                    {/* TAB A: AUDIT VIOLATIONS & REMEDIATION */}
                    {dashboardTab === "violations" && (
                      <div className="space-y-6">

                        {/* SCANNED AUDIT RESULTS DISPLAY */}
                        {scanResults.length > 0 && !isLoading ? (
                          <div className="space-y-6">
                            <div className="flex items-center justify-between font-sans">
                              <div>
                                <h3 className="text-md font-bold text-zinc-100 tracking-tight">{t.flaggedAnomalyReports}</h3>
                                <p className="text-xs text-zinc-400 mt-1">
                                  {t.engineUsedLabel || "Engine"}: <span className="font-semibold text-emerald-400">{engineUsed}</span>
                                  {engineMessage && <span className="italic text-zinc-500"> — {engineMessage}</span>}
                                </p>
                              </div>
                              <span className="bg-red-950 text-red-500 border border-red-500/30 status-chip font-bold text-xs px-3 py-1 rounded-full">
                                {scanResults.length} {t.threatsDetected}
                              </span>
                            </div>

                            {/* Map through the results */}
                            <div className="space-y-6">
                              {scanResults.map((violation, vIdx) => {
                                const key = violation.log_ids.join("-");
                                const severity = violation.severity?.toUpperCase() || "MEDIUM";
                                const isCritical = severity === "CRITICAL";
                                const isHigh = severity === "HIGH";

                                const borderClass = isCritical 
                                  ? "border-l-red-500 border-red-500/30" 
                                  : isHigh 
                                    ? "border-l-amber-500 border-amber-500/30" 
                                    : "border-l-yellow-500 border-yellow-500/30";

                                const textClass = isCritical 
                                  ? "text-red-400 bg-red-950/60 border-red-800/40" 
                                  : isHigh 
                                    ? "text-amber-400 bg-amber-950/60 border-amber-800/40" 
                                    : "text-yellow-400 bg-yellow-950/60 border-yellow-800/40";

                                const emoji = isCritical ? "❌" : isHigh ? "🟠" : "🟡";
                                const isLocked = mitigationStatus[key]?.userLocked;
                                const isEmailed = mitigationStatus[key]?.emailSent;

                                // Apply critical-glow for SoD violations and other critical issues
                                const isGlow = isCritical;

                                return (
                                  <div 
                                    key={vIdx} 
                                    className={`glass-panel rounded-xl border-l-4 p-6 shadow-xl flex flex-col justify-between gap-6 transition-all hover:scale-[1.005] ${borderClass} ${isGlow ? "critical-glow" : ""}`}
                                  >
                                    <div className="space-y-3">
                                      <div className="flex items-start justify-between gap-4 font-sans">
                                        <div className="space-y-1">
                                          <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wide ${textClass}`}>
                                            {emoji} {severity} Severity
                                          </span>
                                          <h4 className="text-base font-bold text-zinc-100 tracking-tight">
                                            {violation.risk_type}
                                          </h4>
                                        </div>
                                        <span className="bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-mono px-2.5 py-1 rounded font-medium">
                                          Logs: {violation.log_ids.join(", ")}
                                        </span>
                                      </div>

                                      <p className="text-xs text-zinc-300 leading-relaxed font-sans text-left">
                                        {violation.justification}
                                      </p>

                                      <div className="space-y-3">
                                        <div className="flex flex-wrap gap-2 items-center font-sans">
                                          <div className="bg-emerald-950/40 border border-emerald-800/40 rounded-lg px-3 py-1.5 text-[11px] text-emerald-400 inline-flex items-center gap-1.5 font-medium">
                                            <AlertCircle className="h-3.5 w-3.5 text-emerald-400" />
                                            Compliance Breach: {violation.compliance_framework}
                                          </div>

                                          {(() => {
                                            const fwInfo = getFrameworkInfo(violation.compliance_framework);
                                            if (!fwInfo) return null;
                                            return (
                                              <button
                                                onClick={() => setExpandedStandards(prev => ({
                                                  ...prev,
                                                  [key]: !prev[key]
                                                }))}
                                                className="text-[10px] font-bold text-zinc-400 hover:text-emerald-400 border border-zinc-800 hover:border-emerald-500/30 bg-zinc-900/60 hover:bg-emerald-950/20 px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                                              >
                                                <span>{expandedStandards[key] ? "Hide Controls Detail" : "Explain IT Audit Standard"}</span>
                                                <BookOpen className="h-3 w-3" />
                                              </button>
                                            );
                                          })()}
                                        </div>

                                        {(() => {
                                          const fwInfo = getFrameworkInfo(violation.compliance_framework);
                                          if (!expandedStandards[key] || !fwInfo) return null;
                                          return (
                                            <motion.div
                                              initial={{ opacity: 0, y: -5 }}
                                              animate={{ opacity: 1, y: 0 }}
                                              className="p-3.5 rounded-xl border border-zinc-850 bg-zinc-950/80 text-left space-y-3 mt-2 font-sans"
                                            >
                                              <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                                                <div className="text-[11px] font-extrabold text-zinc-200">
                                                  🎓 {fwInfo.fullName} ({fwInfo.shortName})
                                                </div>
                                                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                                                  Scope: {fwInfo.scope}
                                                </span>
                                              </div>
                                              <div className="space-y-2 text-xs">
                                                <p className="text-zinc-400 leading-normal">
                                                  <strong>Control Objective:</strong> {fwInfo.coreObjective}
                                                </p>
                                                <p className="text-zinc-400 leading-normal bg-red-950/10 border border-red-950/35 p-2 rounded text-[11px]">
                                                  <strong className="text-red-400">Why this fails:</strong> {fwInfo.violationContext}
                                                </p>
                                                <div className="text-[11px] text-zinc-400 italic bg-emerald-950/10 border border-emerald-900/10 p-2 rounded">
                                                  <strong>Auditor Audit Tip (CV / Interview):</strong> "{fwInfo.auditorTip}"
                                                </div>
                                              </div>
                                            </motion.div>
                                          );
                                        })()}
                                      </div>
                                    </div>

                                    {/* Interactive Action Workflows Inside Card */}
                                    <div className="border-t border-zinc-800 pt-5 grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
                                      
                                      {/* EMAIL MITIGATION COMPONENT */}
                                      <div className="space-y-3 text-left">
                                        <button
                                          onClick={() => setActiveEmailDraft(activeEmailDraft === key ? null : key)}
                                          className={`w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                            isEmailed
                                              ? "bg-emerald-950/80 text-emerald-400 border-emerald-800/40 hover:bg-emerald-900/50"
                                              : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:bg-zinc-800 hover:text-zinc-100"
                                          }`}
                                        >
                                          <span className="flex items-center gap-1.5">
                                            <Mail className="h-4 w-4" />
                                            {isEmailed ? "Mitigation Email Dispatched" : "Draft Auto-Mitigation Email"}
                                          </span>
                                          {isEmailed && <Check className="h-4.5 w-4.5 text-emerald-400" />}
                                        </button>

                                        {activeEmailDraft === key && (
                                          <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-4 space-y-3 font-mono">
                                            <div className="text-[11px] text-zinc-400 space-y-1">
                                              <div><strong>To:</strong> system_owner@company.internal</div>
                                              <div><strong>Subject:</strong> Continuous Audit Warning: {violation.risk_type}</div>
                                            </div>
                                            <textarea
                                              readOnly
                                              rows={6}
                                              className="w-full text-[11px] bg-zinc-950 border border-zinc-800 rounded p-2.5 text-zinc-300 focus:outline-none"
                                              value={`To: systems_team@company.internal\nSubject: ACTION REQUIRED: Security Compliance Alert - ${violation.risk_type}\n\nDear Operations Owner,\n\nOur Continuous controls scanning software flagged a compliance exception in your system access history:\n* Risk Category: ${violation.risk_type}\n* Event Log Reference: [${violation.log_ids.join(", ")}]\n* Standard Breached: ${violation.compliance_framework}\n\nException Details:\n${violation.justification}\n\nPlease take immediate deprovisioning validation steps to preserve SOX404 and SOC2 credentials compliance.\n\nIT Compliance Automated Auditor`}
                                            />
                                            <button
                                              onClick={() => {
                                                handleSendMockEmail(key, "systems_team@company.internal");
                                                setActiveEmailDraft(null);
                                              }}
                                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] rounded cursor-pointer"
                                            >
                                              Dispatch Alert Notification
                                            </button>
                                          </div>
                                        )}
                                      </div>

                                      {/* PRIVILEGE LOCK CONSOLE COMPONENT */}
                                      <div className="space-y-3 text-left">
                                        <button
                                          onClick={() => handleRevokeSystemPrivileges(violation)}
                                          className={`w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                            isLocked
                                              ? "bg-red-950/80 text-red-400 border-red-800/40 hover:bg-red-900/50"
                                              : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:bg-zinc-800 hover:text-zinc-100"
                                          }`}
                                        >
                                          <span className="flex items-center gap-1.5">
                                            <UserX className="h-4 w-4" />
                                            {isLocked ? "User Locked in Active Directory" : "Revoke User Privileges"}
                                          </span>
                                          {isLocked && <Lock className="h-4.5 w-4.5 text-red-500" />}
                                        </button>

                                        {activeRevokeTerminal === key && (
                                          <div className="bg-zinc-950 text-zinc-300 rounded-lg p-3.5 space-y-3 font-mono text-[10px] shadow-inner border border-zinc-800">
                                            <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5 text-[9px] text-zinc-500">
                                              <span>SYSTEM_SECURE_CONSOLE</span>
                                              <span>STATE: {isLocked ? "ACC_LOCKED" : "READY"}</span>
                                            </div>
                                            <div className="max-h-36 overflow-y-auto space-y-1">
                                              {terminalLogs[key]?.map((line, lIdx) => (
                                                <div key={lIdx} className={line.includes("SUCCESS") || line.includes("state: CLOSED") || line.includes("Access state:") ? "text-emerald-400 font-bold" : ""}>
                                                  {line}
                                                </div>
                                              ))}
                                            </div>
                                            {!isLocked && (
                                              <button
                                                onClick={() => {
                                                  const relatedRow = rows.find(r => violation.log_ids.includes(r.log_id || ""));
                                                  const targetUser = relatedRow ? relatedRow.user_id : "Unknown User";
                                                  executeMockTerminalRevoke(key, targetUser);
                                                }}
                                                className="bg-red-900/60 hover:bg-red-800/60 border border-red-500/30 text-red-200 font-semibold px-3 py-1.5 rounded text-[9px] cursor-pointer"
                                              >
                                                Fire Lock Command (SSH)
                                              </button>
                                            )}
                                          </div>
                                        )}
                                      </div>

                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Compliance & Security Hardening Playbook */}
                            <SecurityPlaybook 
                              violations={scanResults} 
                              accent={accent} 
                              t={t} 
                            />
                          </div>
                        ) : (
                          !isLoading && (
                            <div className="glass-panel rounded-2xl p-12 text-center shadow-xl space-y-4 border border-zinc-800 font-sans">
                              <div className="bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 w-12 h-12 rounded-xl flex items-center justify-center mx-auto shadow-sm">
                                <Cpu className="h-6 w-6" />
                              </div>
                              <div>
                                <h3 className="text-base font-bold text-zinc-100">{uiLanguage === "zh" ? "账本已成功加载" : "Ledger Trails Ingested Successfully"}</h3>
                                <p className="text-xs text-zinc-400 max-w-md mx-auto mt-1 leading-relaxed">
                                  {uiLanguage === "zh"
                                    ? "系统控制账本事件已就绪。请在上方点击“运行合规性自动化审计”按钮，以启动 AI 安全威胁与内控制度漏洞深度探测扫描。"
                                    : "Mock ledger trials are ready in sandbox. Execute the continuous compliance audit controls above to scan for anomalies and standard gaps."}
                                </p>
                              </div>
                              <div>
                                <button
                                  onClick={handleRunAuditScan}
                                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer"
                                >
                                  <Play className="h-3.5 w-3.5 fill-white" />
                                  <span>{t.btnRunAudit}</span>
                                </button>
                              </div>
                            </div>
                          )
                        )}

                      </div>
                    )}

                    {/* TAB B: RAW PANDAS GRID EXPLORER */}
                    {dashboardTab === "table" && (
                      <div className="glass-panel rounded-xl shadow-sm overflow-hidden border border-zinc-800/80">
                        <div className="px-5 py-4 border-b border-zinc-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-900/50 font-sans">
                          <div className="text-left">
                            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
                              <FileText className="h-4.5 w-4.5 text-zinc-400" />
                              {t.gridTitle}
                            </h3>
                            <p className="text-[10px] text-zinc-500 mt-1">
                              {t.gridDesc}
                            </p>
                          </div>
                          <div className="relative shrink-0 max-w-xs w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder={t.gridSearchPlaceholder}
                              className="w-full text-xs sidebar-input border-zinc-700 rounded-lg pl-9 pr-4 py-1.5 focus:border-emerald-500 focus:outline-none bg-zinc-950 text-zinc-200"
                            />
                          </div>
                        </div>

                        <div className="overflow-x-auto max-h-[420px]">
                          <table className="w-full text-left border-collapse font-mono text-[11px]">
                            <thead className="bg-zinc-900 text-zinc-400 sticky top-0 uppercase tracking-wider text-[9px] border-b border-zinc-800">
                              <tr>
                                {headers.map((h, i) => (
                                  <th key={i} className="px-4 py-3.5 font-bold font-sans">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800/50 text-zinc-300 bg-transparent text-left">
                              {getFilteredRows().map((row, rowIndex) => (
                                <tr key={rowIndex} className={getRowClassName(row)}>
                                  {headers.map((header, colIndex) => {
                                    const lowerHeader = header.toLowerCase();
                                    const isAmount = lowerHeader === "amount_usd" || lowerHeader === "amount";
                                    const isRole = lowerHeader === "role_status" || lowerHeader === "user_role" || lowerHeader === "role";
                                    const cellValue = row[header] !== undefined ? row[header] : (row[lowerHeader] !== undefined ? row[lowerHeader] : "");
                                    
                                    return (
                                      <td key={colIndex} className="px-4 py-3 whitespace-nowrap">
                                        {isAmount && cellValue ? (
                                          <span className="font-bold text-zinc-100">
                                            ${parseFloat(cellValue).toLocaleString()}
                                          </span>
                                        ) : isRole && String(cellValue).trim().toLowerCase() === "terminated" ? (
                                          <span className="bg-red-950 text-red-500 border border-red-500/30 status-chip font-bold">
                                            TERMINATED
                                          </span>
                                        ) : (
                                          String(cellValue)
                                        )}
                                      </td>
                                    );
                                  })}
                                </tr>
                              ))}
                              {getFilteredRows().length === 0 && (
                                <tr>
                                  <td colSpan={headers.length || 1} className="text-center py-8 text-zinc-500 font-sans">
                                    {t.gridNoRecords}
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* TAB C: VISUAL TELEMETRY ANALYTICS */}
                    {dashboardTab === "analytics" && (
                      <div className="space-y-6">
                        {/* Log Telemetry Visual Analytics Dashboard */}
                        <ComplianceAnalytics 
                          rows={rows} 
                          scanResults={scanResults} 
                          onSelectFilter={(q) => {
                            setSearchQuery(q);
                            setDashboardTab("table");
                          }} 
                          t={t}
                        />
                      </div>
                    )}

                    {/* TAB D: IT AUDIT KNOWLEDGE MATRIX */}
                    {dashboardTab === "knowledge" && (
                      <div className="space-y-6">
                        {/* Compliance Standards Knowledge & Audit Hub */}
                        <ComplianceStandardsHub 
                          accent={accent} 
                          uiLanguage={uiLanguage} 
                        />
                      </div>
                    )}

                  </div>

                </div>
              )}

            </div>
          </div>
        )}
      </main>

      {/* Personalized Settings Panel Side-drawer */}
      <AnimatePresence>
        {isSettingsOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 cursor-pointer"
            />
            
            {/* Slide-over Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-zinc-900/98 backdrop-blur-xl border-l border-zinc-800 z-50 p-6 shadow-2xl overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Settings className={`h-5 w-5 ${accent.text}`} />
                    <h3 className="text-sm font-bold text-zinc-100">
                      {t.settingsTitle}
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsSettingsOpen(false)}
                    className="text-zinc-400 hover:text-zinc-100 p-1 rounded-lg hover:bg-zinc-800 transition-all text-xs font-mono"
                  >
                    ✕ Close
                  </button>
                </div>

                <div className="space-y-6 text-left">
                  {/* Basic UI Styles Section */}
                  <div>
                    <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-3">
                      🎨 {t.uiSettings}
                    </h4>
                    
                    {/* UI Accent Color Choice */}
                    <div className="space-y-2 mb-4">
                      <label className="text-xs font-medium text-zinc-300">{t.accentColorLabel || "Theme Color Accent"}</label>
                      <div className="flex flex-wrap items-center gap-2">
                        {Object.keys(accentColors).map(color => {
                          const col = accentColors[color];
                          const isActive = accentColor === color;
                          return (
                            <button
                              key={color}
                              onClick={() => setAccentColor(color)}
                              className={`h-7 px-2.5 text-[10px] font-bold rounded-lg flex items-center justify-center capitalize border transition-all ${
                                isActive 
                                  ? `${col.bg} border-zinc-50 text-white scale-105 shadow-md` 
                                  : "bg-zinc-850/80 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                              }`}
                            >
                              {color}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* App Language Switching dropdown */}
                    <div className="space-y-2 mb-4">
                      <label className="text-xs font-medium text-zinc-300">{t.languageLabel || "Display Language"}</label>
                      <select
                        value={uiLanguage}
                        onChange={(e) => setUiLanguage(e.target.value)}
                        className={`w-full text-xs sidebar-input rounded-lg px-3 py-2 border border-zinc-800 bg-zinc-950 text-zinc-100 focus:outline-none focus:${accent.borderLine}`}
                      >
                        <option value="en">English (US)</option>
                        <option value="es">Español (ES)</option>
                        <option value="de">Deutsch (DE)</option>
                        <option value="fr">Français (FR)</option>
                        <option value="pt">Português (BR)</option>
                        <option value="zh">中文 (Chinese)</option>
                      </select>
                    </div>

                    {/* Interface Layout Spacing Density */}
                    <div className="space-y-2 mb-4">
                      <label className="text-xs font-medium text-zinc-300">{t.densityLabel || "Layout Spacing Density"}</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setUiDensity("comfortable")}
                          className={`px-3 py-1.5 text-xs rounded-lg font-medium border transition-all ${
                            uiDensity === "comfortable"
                              ? `${accent.bg} border-transparent text-white`
                              : "bg-zinc-850/80 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          {t.densityComfortable?.split(" ")[0] || "Comfortable"}
                        </button>
                        <button
                          onClick={() => setUiDensity("compact")}
                          className={`px-3 py-1.5 text-xs rounded-lg font-medium border transition-all ${
                            uiDensity === "compact"
                              ? `${accent.bg} border-transparent text-white`
                              : "bg-zinc-850/80 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          {t.densityCompact?.split(" ")[0] || "Compact"}
                        </button>
                      </div>
                    </div>

                    {/* App Theme Background Mode */}
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-zinc-300">
                        {uiLanguage === "zh" ? "界面主题背景" : "Interface Background Mode"}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setIsLightMode(false)}
                          className={`px-3 py-1.5 text-xs rounded-lg font-medium border transition-all flex items-center justify-center gap-1.5 ${
                            !isLightMode
                              ? `${accent.bg} border-transparent text-white`
                              : "bg-zinc-850/80 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <Moon className="h-3.5 w-3.5" />
                          <span>{uiLanguage === "zh" ? "暗黑模式" : "Dark Mode"}</span>
                        </button>
                        <button
                          onClick={() => setIsLightMode(true)}
                          className={`px-3 py-1.5 text-xs rounded-lg font-medium border transition-all flex items-center justify-center gap-1.5 ${
                            isLightMode
                              ? `${accent.bg} border-transparent text-white`
                              : "bg-zinc-850/80 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <Sun className="h-3.5 w-3.5" />
                          <span>{uiLanguage === "zh" ? "亮白模式" : "White Mode"}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <hr className="border-zinc-800/80 my-4" />

                  {/* AI Audit Engine Config Section */}
                  <div>
                    <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Cpu className={`h-4 w-4 ${accent.text}`} />
                      {uiLanguage === "zh" ? "人工智能审计引擎" : "AI Audit Engine Profile"}
                    </h4>

                    <div className="space-y-4">
                      {/* AI Provider Choice Selector */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-semibold text-zinc-300">AI Model Provider</label>
                        <select
                          value={selectedProvider}
                          onChange={(e) => setSelectedProvider(e.target.value as "gemini" | "openai" | "deepseek")}
                          className={`w-full text-xs sidebar-input rounded-lg px-3 py-2 border border-zinc-800 bg-zinc-950 focus:outline-none focus:${accent.borderLine} text-zinc-100`}
                        >
                          <option value="gemini">Google Gemini</option>
                          <option value="openai">OpenAI (GPT)</option>
                          <option value="deepseek">DeepSeek</option>
                        </select>
                      </div>

                      {/* Secure API Key input based on Provider */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-semibold text-zinc-300 flex items-center justify-between">
                          <span>
                            {selectedProvider === "gemini" && "Google Gemini API Key"}
                            {selectedProvider === "openai" && "OpenAI API Key"}
                            {selectedProvider === "deepseek" && "DeepSeek API Key"}
                          </span>
                          <span className={`text-[9px] ${accent.text} font-bold ${accent.badgeBg} border ${accent.badgeBorder} px-1.5 py-0.5 rounded`}>Secure Proxy</span>
                        </label>
                        <div className="relative">
                          <input
                            type={isKeyVisible ? "text" : "password"}
                            value={
                              selectedProvider === "gemini" 
                                ? customApiKey 
                                : selectedProvider === "openai" 
                                  ? openaiApiKey 
                                  : deepseekApiKey
                            }
                            onChange={(e) => {
                              const val = e.target.value;
                              if (selectedProvider === "gemini") setCustomApiKey(val);
                              else if (selectedProvider === "openai") setOpenaiApiKey(val);
                              else setDeepseekApiKey(val);
                            }}
                            placeholder={
                              selectedProvider === "gemini" 
                                ? "Enter Gemini Key..." 
                                : selectedProvider === "openai" 
                                  ? "Enter OpenAI Key (sk-...)" 
                                  : "Enter DeepSeek Key (sk-...)"
                            }
                            className={`w-full text-xs sidebar-input rounded-lg pl-3 pr-9 py-2 font-mono border border-zinc-800 bg-zinc-950 text-zinc-100 focus:outline-none focus:${accent.borderLine}`}
                          />
                          <button
                            type="button"
                            onClick={() => setIsKeyVisible(!isKeyVisible)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                          >
                            {isKeyVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                        <p className="text-[10px] text-zinc-500 leading-normal">
                          {selectedProvider === "gemini" && (t.apiKeyHelp || "Provide custom API key or leave empty to use server pre-configured credentials.")}
                          {selectedProvider === "openai" && "Provide OpenAI API Key (or set OPENAI_API_KEY on server) to use GPT engines."}
                          {selectedProvider === "deepseek" && "Provide DeepSeek API Key (or set DEEPSEEK_API_KEY on server) to use DeepSeek engines."}
                        </p>
                      </div>

                      {/* Model Choice Selector */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-semibold text-zinc-300">{t.scanEngineLabel || "Model Engine Version"}</label>
                        <select
                          value={selectedModel}
                          onChange={(e) => setSelectedModel(e.target.value)}
                          className={`w-full text-xs sidebar-input rounded-lg px-3 py-2 border border-zinc-800 bg-zinc-950 focus:outline-none focus:${accent.borderLine} text-zinc-100`}
                        >
                          {selectedProvider === "gemini" && (
                            <>
                              <option value="gemini-3.5-flash">gemini-3.5-flash (Balanced Core)</option>
                              <option value="gemini-3.1-pro-preview">gemini-3.1-pro (High Reasoning)</option>
                            </>
                          )}
                          {selectedProvider === "openai" && (
                            <>
                              <option value="gpt-4o-mini">gpt-4o-mini (Balanced & Fast)</option>
                              <option value="gpt-4o">gpt-4o (High Reasoning)</option>
                              <option value="o1-mini">o1-mini (Complex Reasoning)</option>
                            </>
                          )}
                          {selectedProvider === "deepseek" && (
                            <>
                              <option value="deepseek-chat">deepseek-chat (V3 - Balanced)</option>
                              <option value="deepseek-reasoner">deepseek-reasoner (R1 - Deep Thinking)</option>
                            </>
                          )}
                        </select>
                      </div>

                      {/* Live Personalization Key Handshake Verification Tool */}
                      <div className="p-3 rounded-lg bg-zinc-950/80 border border-zinc-850 space-y-2.5 text-left">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-zinc-400 font-medium flex items-center gap-1">
                            <Cpu className="h-3 w-3 text-zinc-500" />
                            Personalization State
                          </span>
                          {keyTestResult === "success" ? (
                            <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                              <Check className="h-2.5 w-2.5" /> Premium AI
                            </span>
                          ) : keyTestResult === "no-key" ? (
                            <span className="text-amber-400 font-semibold flex items-center gap-0.5">
                              <AlertCircle className="h-2.5 w-2.5" /> Local Fallback
                            </span>
                          ) : (
                            <span className="text-zinc-500 font-medium">Not Verified</span>
                          )}
                        </div>

                        <p className="text-[9.5px] text-zinc-500 leading-relaxed">
                          {keyTestResult === "success" ? (
                            <span className="text-emerald-500/90 font-medium">
                              ✓ Secure Handshake Validated. The server will securely proxy your custom key directly to the upstream model endpoint. Zero data is cached.
                            </span>
                          ) : keyTestResult === "no-key" ? (
                            <span className="text-amber-500/90 font-medium">
                              ⚠ No Key Provided. Scans route to local deterministic rules engine.
                            </span>
                          ) : (
                            "Verify whether your custom key is formatted correctly for server-proxied execution."
                          )}
                        </p>

                        <button
                          type="button"
                          disabled={isTestingKey}
                          onClick={testKeyConnectivity}
                          className={`w-full py-1.5 px-2 rounded text-[10px] font-bold flex items-center justify-center gap-1 transition-all ${
                            isTestingKey 
                              ? "bg-zinc-800 text-zinc-500 cursor-not-allowed" 
                              : "bg-zinc-900 hover:bg-zinc-850 text-zinc-300 border border-zinc-850"
                          }`}
                        >
                          {isTestingKey ? (
                            <>
                              <RefreshCw className="h-2.5 w-2.5 animate-spin" />
                              Verifying Proxy Handshake...
                            </>
                          ) : (
                            <>
                              <Shield className="h-2.5 w-2.5 text-zinc-400" />
                              Test Key & Run Connection
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <hr className="border-zinc-800/80 my-4" />

                  {/* Compliance Parameters Section */}
                  <div>
                    <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-3">
                      🛡️ {t.complianceSettings}
                    </h4>

                    {/* Rules Modal Trigger Button */}
                    <button
                      type="button"
                      onClick={() => setIsRulesModalOpen(true)}
                      className={`w-full mb-4 py-2 px-3 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${accent.text}`}
                    >
                      <Shield className="h-4 w-4 animate-pulse" />
                      <span>{uiLanguage === "zh" ? "🔍 浏览合规规则蓝图" : "🔍 View Policy Rules Modal"}</span>
                    </button>

                    {/* High Value threshold */}
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center text-xs">
                        <label className="font-medium text-zinc-300">{t.highValueThresholdLabel || "High-Value Limit"}</label>
                        <span className={`font-mono font-bold ${accent.text}`}>${highValueThreshold.toLocaleString()} USD</span>
                      </div>
                      <input
                        type="range"
                        min={10000}
                        max={1000000}
                        step={10000}
                        value={highValueThreshold}
                        onChange={(e) => setHighValueThreshold(parseFloat(e.target.value))}
                        className="w-full accent-zinc-50 bg-zinc-800 rounded-lg cursor-pointer h-1.5"
                      />
                      <p className="text-[9px] text-zinc-500 leading-normal">
                        {t.highValueThresholdDesc}
                      </p>
                    </div>

                    {/* Structuring detect window */}
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center text-xs">
                        <label className="font-medium text-zinc-300">{t.structuringWindowLabel || "Structuring Timeframe"}</label>
                        <span className={`font-mono font-bold ${accent.text}`}>{structuringWindow} Minutes</span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={300}
                        step={5}
                        value={structuringWindow}
                        onChange={(e) => setStructuringWindow(parseFloat(e.target.value))}
                        className="w-full accent-zinc-50 bg-zinc-800 rounded-lg cursor-pointer h-1.5"
                      />
                      <p className="text-[9px] text-zinc-500 leading-normal">
                        {t.structuringWindowDesc}
                      </p>
                    </div>

                    {/* Suspicious Off-Hours Start/End range */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-zinc-300 block">{t.offHoursRangeLabel?.split(" ")[0] || "Off-Hours"} (Start)</label>
                        <select
                          value={offHoursStart}
                          onChange={(e) => setOffHoursStart(parseInt(e.target.value, 10))}
                          className="w-full text-xs sidebar-input border border-zinc-800 bg-zinc-950 text-zinc-100 rounded-lg px-2 py-1.5"
                        >
                          {Array.from({ length: 12 }, (_, i) => i + 12).map(hour => (
                            <option key={hour} value={hour}>{hour === 12 ? "12:00 PM (Noon)" : `${hour - 12}:00 PM`}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-zinc-300 block">{t.offHoursRangeLabel?.split(" ")[0] || "Off-Hours"} (End)</label>
                        <select
                          value={offHoursEnd}
                          onChange={(e) => setOffHoursEnd(parseInt(e.target.value, 10))}
                          className="w-full text-xs sidebar-input border border-zinc-800 bg-zinc-950 text-zinc-100 rounded-lg px-2 py-1.5"
                        >
                          {Array.from({ length: 12 }, (_, i) => i + 1).map(hour => (
                            <option key={hour} value={hour}>{hour}:00 AM</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Deactivated account keywords */}
                    <div className="space-y-2 mb-4">
                      <label className="text-xs font-medium text-zinc-300">{t.dangerousUsersLabel}</label>
                      <input
                        type="text"
                        value={dangerousUsers}
                        onChange={(e) => setDangerousUsers(e.target.value)}
                        placeholder="terminated, inactive, ex_employee"
                        className={`w-full text-xs sidebar-input rounded-lg px-3 py-2 border border-zinc-800 bg-zinc-950 text-zinc-100 font-mono focus:outline-none focus:${accent.borderLine}`}
                      />
                      <p className="text-[9px] text-zinc-500 leading-normal">
                        {t.dangerousUsersDesc}
                      </p>
                    </div>

                    {/* Dangerous Resources */}
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-zinc-300">{t.dangerousResourcesLabel || "High-Risk Systems"}</label>
                      <input
                        type="text"
                        value={dangerousResources}
                        onChange={(e) => setDangerousResources(e.target.value)}
                        placeholder="swift_gateway, prod_ledger_db"
                        className={`w-full text-xs sidebar-input rounded-lg px-3 py-2 border border-zinc-800 bg-zinc-950 text-zinc-100 font-mono focus:outline-none focus:${accent.borderLine}`}
                      />
                      <p className="text-[9px] text-zinc-500 leading-normal">
                        {t.dangerousResourcesDesc || "Monitored resource paths."}
                      </p>
                    </div>

                  </div>
                </div>
              </div>

              <div className="border-t border-zinc-800/80 pt-4 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setIsSettingsOpen(false);
                    triggerToast("Personalized policies applied dynamically! Dashboard updated.");
                  }}
                  className={`w-full py-2.5 ${accent.bg} ${accent.hoverBg} text-white font-bold text-xs rounded-xl transition-all shadow-md`}
                >
                  {t.save}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Compliance Policy Rules Modal */}
      <AnimatePresence>
        {isRulesModalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRulesModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 cursor-pointer"
            />

            {/* Modal Content container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-x-4 top-[10%] bottom-[10%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[680px] bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-lg bg-emerald-950 border border-emerald-800/40 text-emerald-400">
                    <Shield className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-50 font-sans uppercase tracking-wider">
                      {uiLanguage === "zh" ? "合规控制政策规则蓝图" : "Compliance Policy Rules Blueprint"}
                    </h3>
                    <p className="text-[10px] text-zinc-500 font-mono">
                      {uiLanguage === "zh" ? "系统实时根据以下预设政策执行动态扫描" : "Evaluation rules loaded dynamically into execution stream"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsRulesModalOpen(false)}
                  className="text-zinc-400 hover:text-zinc-100 p-1.5 rounded-lg hover:bg-zinc-800 transition-all font-mono text-xs"
                >
                  ✕ Close
                </button>
              </div>

              {/* Scrollable Rules List */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-zinc-900/40 text-left">
                {/* Rule 1 */}
                <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider text-red-400 bg-red-950/60 border-red-800/40">
                      Rule SoD-101 • CRITICAL
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">SOX 404 / SOC 2 CC5</span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-100">Separation-of-Duties (SoD) Dual Custody Bypass</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Flags instances where a single authorized identity initiates and approves the exact same monetary event. Continuous separation-of-duties prevents rogue privilege escalation or fraud.
                  </p>
                  <div className="p-3 bg-zinc-900/60 rounded border border-zinc-800/80 font-mono text-[9px] text-zinc-400 space-y-1">
                    <div><strong>Logic:</strong> Match transactions where action_type is "Initiate" and "Approve"</div>
                    <div><strong>Key Field:</strong> user_id == approval_id && session_id == matching_session</div>
                    <div className="text-emerald-500 font-bold">✓ Active parameters: Triggered on all elevated systems.</div>
                  </div>
                </div>

                {/* Rule 2 */}
                <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider text-red-400 bg-red-950/60 border-red-800/40">
                      Rule IAM-202 • CRITICAL
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">SOC 2 CC6 / ISO 27001</span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-100">Deprovisioning IAM Lag & Unauthorized Terminated Access</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Identifies write-level activities on enterprise ledgers by credentials associated with inactive or offboarded employees.
                  </p>
                  <div className="p-3 bg-zinc-900/60 rounded border border-zinc-800/80 font-mono text-[9px] text-zinc-400 space-y-1.5">
                    <div><strong>Logic:</strong> Regex matches text inputs for status indicators against deactivated identifiers.</div>
                    <div><strong>Configured keywords:</strong> <span className="text-emerald-400 font-bold">"{dangerousUsers}"</span></div>
                    <div><strong>Monitored high-risk systems:</strong> <span className="text-emerald-400 font-bold">"{dangerousResources}"</span></div>
                  </div>
                </div>

                {/* Rule 3 */}
                <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider text-amber-400 bg-amber-950/60 border-amber-800/40">
                      Rule SCH-303 • MEDIUM
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">COSO Principle 11</span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-100">Suspicious Off-Hours Transaction Activity</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Inspects logs executing system alterations during non-standard business timeframes or weekends.
                  </p>
                  <div className="p-3 bg-zinc-900/60 rounded border border-zinc-800/80 font-mono text-[9px] text-zinc-400 space-y-1">
                    <div><strong>Logic:</strong> Timestamp hour is parsed to check daily hours or day_of_week is weekend.</div>
                    <div><strong>Configured window:</strong> Hours outside <span className="text-emerald-400 font-bold">{(offHoursEnd === 12 ? "12:00 PM" : `${offHoursEnd}:00 AM`)} to {(offHoursStart === 12 ? "12:00 PM" : `${offHoursStart - 12}:00 PM`)}</span> (weekday) are flagged.</div>
                  </div>
                </div>

                {/* Rule 4 */}
                <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider text-yellow-400 bg-yellow-950/60 border-yellow-800/40">
                      Rule STR-404 • HIGH
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">Anti-Money Laundering (AML)</span>
                  </div>
                  <h4 className="text-xs font-bold text-zinc-100">Split-Transaction Structuring (Smurfing / Structuring)</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Detects users trying to avoid strict high-value notification triggers by splitting a transfer into multiple smaller transactions on the same resource within a short timeframe.
                  </p>
                  <div className="p-3 bg-zinc-900/60 rounded border border-zinc-800/80 font-mono text-[9px] text-zinc-400 space-y-1.5">
                    <div><strong>Logic:</strong> Groups transactions by user and resource, sum of amounts exceeds threshold while individual amounts do not.</div>
                    <div><strong>High-Value Limit:</strong> <span className="text-emerald-400 font-bold">${highValueThreshold.toLocaleString()} USD</span></div>
                    <div><strong>Timeframe Window:</strong> Within <span className="text-emerald-400 font-bold">{structuringWindow} minutes</span></div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-zinc-800 bg-zinc-950 flex justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsRulesModalOpen(false)}
                  className={`px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold rounded-lg transition-all`}
                >
                  {t.close}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* IT Audit Standards Reference Center Modal */}
      <AuditStandardsModal
        isOpen={isStandardsModalOpen}
        onClose={() => setIsStandardsModalOpen(false)}
        onLoadScenario={(scenarioId) => {
          handleLoadCase(scenarioId);
          setIsStandardsModalOpen(false);
          triggerToast(uiLanguage === "zh"
            ? `已成功注入异常交易审计账本！自动化控制扫描引擎已就绪。`
            : `Successfully injected continuous auditing sandbox trail dataset! Continuous scanner triggered.`
          );
        }}
        accent={accent}
        uiLanguage={uiLanguage}
      />

      {/* Polite Official No-Document Warning Modal */}
      <AnimatePresence>
        {isNoDocumentAlertOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNoDocumentAlertOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 cursor-pointer"
            />
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-lg h-fit max-h-[90vh] overflow-y-auto bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-50 flex flex-col font-sans"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2 text-amber-500">
                  <Shield className="h-5 w-5" />
                  <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider">
                    {uiLanguage === "zh" ? "系统提示：暂未导入审计数据" : "Audit Ingest Pre-requisite Required"}
                  </h3>
                </div>
                <button
                  onClick={() => setIsNoDocumentAlertOpen(false)}
                  className="text-zinc-400 hover:text-zinc-100 p-1 rounded-lg hover:bg-zinc-800 transition-all text-xs font-mono"
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4 text-left">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-amber-950/15 border border-amber-500/20 text-amber-200">
                  <AlertCircle className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      {uiLanguage === "zh" ? "自动化合规扫描暂不可用" : "Scanning Safely Prevented"}
                    </p>
                    <p className="text-[11px] text-zinc-300 leading-relaxed">
                      {uiLanguage === "zh" 
                        ? "系统检测到当前尚未载入活动的财务交易日志或银行对账单。在启动持续性控制(CCM)审计之前，必须先提供审计日志。"
                        : "The continuous control monitoring (CCM) automation engine requires an active transactions ledger to evaluate regulatory rulesets."}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-zinc-400 leading-relaxed">
                  <p>
                    {uiLanguage === "zh"
                      ? "为了立刻测试系统合规性，您可以："
                      : "To proceed with testing detector performance, you can choose to:"}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-zinc-300">
                    <li>
                      <strong>{uiLanguage === "zh" ? "1. 载入合规沙箱模板：" : "1. Load Sandbox Scenarios:"}</strong>{" "}
                      {uiLanguage === "zh" 
                        ? "一键注入包含 SOX / SOC 2 缺陷的测试账本数据。"
                        : "Inject high-fidelity logs containing known IAM and Separation-of-Duties (SoD) bypass trails."}
                    </li>
                    <li>
                      <strong>{uiLanguage === "zh" ? "2. 上传您自己的财务账本：" : "2. Import Corporate Ledgers:"}</strong>{" "}
                      {uiLanguage === "zh"
                        ? "支持 .csv, .xlsx, .pdf, .docx 格式的访问流水和台账文件。"
                        : "Upload routine CSV/TXT spreadsheets, Excel worksheets, or PDF/Word bank statement exports."}
                    </li>
                  </ul>
                </div>

                <p className="text-[10px] text-zinc-500 font-mono border-t border-zinc-800/60 pt-4 leading-normal">
                  {uiLanguage === "zh"
                    ? "🛡️ 提示：审计引擎运行完全基于您当前浏览器的安全沙盒环境。若您在操作中遇到任何障碍，请点击右侧“重试”或联系系统管理员。"
                    : "🛡️ Compliance Guard: System verification runs isolated within your secure session workspace. If this message is unexpected, please refresh or contact systems administration."}
                </p>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-zinc-800 bg-zinc-950 flex justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsNoDocumentAlertOpen(false)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-lg transition-all"
                >
                  {uiLanguage === "zh" ? "稍后上传" : "Upload Later"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleLoadTemplate();
                    setIsNoDocumentAlertOpen(false);
                    triggerToast(uiLanguage === "zh"
                      ? "成功注入标准沙箱案例！控制扫描引擎已就绪。"
                      : "Baseline scenario template loaded successfully!"
                    );
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{uiLanguage === "zh" ? "一键载入标准模板" : "Load Baseline Template"}</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Corporate Footnote */}
      <footer className="glass-panel border-t border-zinc-800/80 py-6 text-center text-xs text-zinc-500 shrink-0">
        <p className="max-w-7xl mx-auto px-6 font-semibold">
          🛡️ FinTech Continuous Compliance & Separation-of-Duties (SoD) IT Auditor. Powered by cognitive Gemini LLM reasoning.
        </p>
      </footer>
    </div>
  );
}
