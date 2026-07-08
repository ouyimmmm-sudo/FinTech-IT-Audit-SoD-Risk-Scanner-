import React, { useMemo, useState } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from "recharts";
import { LogRow, ComplianceViolation } from "../types";
import { TranslationDict } from "../localization";
import { 
  BarChart3, 
  PieChart as PieIcon, 
  TrendingUp, 
  Activity, 
  ShieldAlert, 
  Users, 
  DollarSign, 
  Database 
} from "lucide-react";

interface ComplianceAnalyticsProps {
  rows: LogRow[];
  scanResults: ComplianceViolation[];
  onSelectFilter: (query: string) => void;
  t?: TranslationDict;
}

export function ComplianceAnalytics({ rows, scanResults, onSelectFilter, t }: ComplianceAnalyticsProps) {
  const [activeChartTab, setActiveChartTab] = useState<"financials" | "roles" | "resources" | "threats">("financials");

  // Local threat heuristics count (matching danger keywords like ex_employee, terminated, inactive)
  const localThreatCount = useMemo(() => {
    return rows.filter(row => {
      const status = (row.role_status || "").toLowerCase();
      const action = (row.action || "").toLowerCase();
      const isDeactivated = 
        status.includes("terminated") || 
        status.includes("inactive") || 
        status.includes("revoked") || 
        status.includes("ex_employee") || 
        status.includes("former") || 
        status.includes("deactivated");
      return isDeactivated && action !== "";
    }).length;
  }, [rows]);

  // 1. Process Financial Data for Transactions (Top users by volume and value)
  const financialData = useMemo(() => {
    const userMap: { [key: string]: { user_id: string; totalAmount: number; txCount: number } } = {};
    
    rows.forEach(row => {
      const amt = parseFloat(row.amount_usd || "0");
      const user = row.user_id || "UNKNOWN";
      if (!isNaN(amt) && amt > 0) {
        if (!userMap[user]) {
          userMap[user] = { user_id: user, totalAmount: 0, txCount: 0 };
        }
        userMap[user].totalAmount += amt;
        userMap[user].txCount += 1;
      }
    });

    return Object.values(userMap)
      .sort((a, b) => b.totalAmount - a.totalAmount)
      .slice(0, 8); // Top 8 transacting users
  }, [rows]);

  // 2. Process Role Distribution
  const roleData = useMemo(() => {
    const roleMap: { [key: string]: number } = {};
    rows.forEach(row => {
      let role = row.role_status || "UNKNOWN";
      // Normalize role names for nicer grouping
      if (role.toLowerCase().includes("terminated") || role.toLowerCase().includes("ex_employee")) {
        role = "Terminated";
      } else if (role.toLowerCase().includes("manager")) {
        role = "Management";
      } else if (role.toLowerCase().includes("operator")) {
        role = "Operators";
      } else if (role.toLowerCase().includes("auditor")) {
        role = "Audit/Risk";
      } else {
        role = role.split("_").join(" ");
      }
      roleMap[role] = (roleMap[role] || 0) + 1;
    });

    return Object.entries(roleMap).map(([name, value]) => ({
      name,
      value
    })).sort((a, b) => b.value - a.value);
  }, [rows]);

  // 3. Process Resource/Component Distribution
  const resourceData = useMemo(() => {
    const resourceMap: { [key: string]: { resource: string; events: number; totalValue: number } } = {};
    rows.forEach(row => {
      const resName = (row.resource || "UNKNOWN").split("_").join(" ");
      const amt = parseFloat(row.amount_usd || "0");
      if (!resourceMap[resName]) {
        resourceMap[resName] = { resource: resName, events: 0, totalValue: 0 };
      }
      resourceMap[resName].events += 1;
      if (!isNaN(amt)) {
        resourceMap[resName].totalValue += amt;
      }
    });

    return Object.values(resourceMap)
      .sort((a, b) => b.events - a.events)
      .slice(0, 6);
  }, [rows]);

  // 4. Process Threat and Vulnerability Severity
  const threatData = useMemo(() => {
    const severityMap: { [key: string]: number } = {
      "CRITICAL": 0,
      "HIGH": 0,
      "MEDIUM": 0,
      "LOW": 0
    };

    scanResults.forEach(res => {
      const sev = (res.severity || "MEDIUM").toUpperCase();
      if (severityMap[sev] !== undefined) {
        severityMap[sev] += 1;
      } else {
        severityMap["MEDIUM"] += 1;
      }
    });

    // Fallback if no scans run yet: let's build heuristic violations to populate preview
    if (scanResults.length === 0) {
      // Run quick local check to feed a preview
      rows.forEach(row => {
        const status = (row.role_status || "").toLowerCase();
        const action = (row.action || "").toLowerCase();
        
        const isTerminatedWrite = (
          status.includes("terminated") || 
          status.includes("inactive") || 
          status.includes("revoked") || 
          status.includes("ex_employee") || 
          status.includes("former")
        ) && action !== "";

        if (isTerminatedWrite) {
          severityMap["CRITICAL"] += 1;
        }
      });

      // Add a couple of medium/high placeholder counts to show potential scan framework risk map
      severityMap["HIGH"] = Math.max(1, Math.floor(rows.length / 10));
      severityMap["MEDIUM"] = Math.max(1, Math.floor(rows.length / 8));
    }

    return Object.entries(severityMap).map(([name, value]) => ({
      name,
      value
    }));
  }, [rows, scanResults]);

  // Colors mapping for charts
  const COLORS = {
    emerald: ["#10b981", "#34d399", "#059669", "#047857", "#6ee7b7"],
    roleColors: ["#0284c7", "#f59e0b", "#ef4444", "#10b981", "#8b5cf6", "#ec4899"],
    threatColors: {
      "CRITICAL": "#ef4444",
      "HIGH": "#f59e0b",
      "MEDIUM": "#eab308",
      "LOW": "#10b981"
    }
  };

  const getThreatColor = (name: string) => {
    return COLORS.threatColors[name as keyof typeof COLORS.threatColors] || "#888888";
  };

  // Quick stats calculations
  const avgTxAmount = useMemo(() => {
    const validTxs = rows.map(r => parseFloat(r.amount_usd || "0")).filter(v => !isNaN(v) && v > 0);
    if (validTxs.length === 0) return 0;
    return validTxs.reduce((sum, v) => sum + v, 0) / validTxs.length;
  }, [rows]);

  const maxTxRow = useMemo(() => {
    let maxVal = 0;
    let maxUser = "N/A";
    rows.forEach(row => {
      const val = parseFloat(row.amount_usd || "0");
      if (!isNaN(val) && val > maxVal) {
        maxVal = val;
        maxUser = row.user_id || "N/A";
      }
    });
    return { value: maxVal, user: maxUser };
  }, [rows]);

  // Formatting helpers
  const formatCurrency = (val: number) => {
    if (val >= 1000000) {
      return `$${(val / 1000000).toFixed(1)}M`;
    }
    if (val >= 1000) {
      return `$${(val / 1000).toFixed(0)}K`;
    }
    return `$${val}`;
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-zinc-800 bg-zinc-950/40 shadow-xl space-y-5">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
            <Activity className="h-5 w-5 text-emerald-400" />
            {t ? t.analyticsTitle : "Control Analytics Dashboard"}
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            {t ? t.analyticsDesc : "Real-time visual ledger audit trail telemetry, role profiles, and threat maps."}
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-zinc-900/80 rounded-lg p-0.5 border border-zinc-800">
          <button
            onClick={() => setActiveChartTab("financials")}
            className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
              activeChartTab === "financials"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {t ? t.analyticsTabFinancials : "Financials"}
          </button>
          <button
            onClick={() => setActiveChartTab("roles")}
            className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
              activeChartTab === "roles"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {t ? t.analyticsTabRoles : "Access Roles"}
          </button>
          <button
            onClick={() => setActiveChartTab("resources")}
            className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
              activeChartTab === "resources"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {t ? t.analyticsTabComponents : "Components"}
          </button>
          <button
            onClick={() => setActiveChartTab("threats")}
            className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
              activeChartTab === "threats"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {t ? t.analyticsTabThreats : "Threat Profile"}
          </button>
        </div>
      </div>

      {/* Grid: Main Chart & Side Insights Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        
        {/* Left Side: Interactive Chart Canvas (3/4 width on desktop) */}
        <div className="lg:col-span-3 bg-zinc-900/30 border border-zinc-800/80 rounded-xl p-4 min-h-[300px] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
              {activeChartTab === "financials" && (t ? t.analyticsChartTopTransacting : "Top Transacting Accounts (Aggregated Value)")}
              {activeChartTab === "roles" && (t ? t.analyticsChartIdentityBreakdown : "Identity Breakdown (Event Volume by Access Level)")}
              {activeChartTab === "resources" && (t ? t.analyticsChartSystemComponent : "System Component & Resource Density Map")}
              {activeChartTab === "threats" && (t ? t.analyticsChartRegulatoryCompliance : "Regulatory Compliance Vulnerability Map")}
            </span>
            <span className="text-[9px] text-zinc-500 font-mono">
              {t ? t.analyticsChartClickToSearch : "Click elements to search/filter log grid"}
            </span>
          </div>

          <div className="w-full h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              {activeChartTab === "financials" ? (
                <BarChart
                  data={financialData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                  onClick={(state: any) => {
                    if (state && state.activePayload && state.activePayload[0]) {
                      const payload = state.activePayload[0].payload;
                      onSelectFilter(String(payload.user_id));
                    }
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis 
                    dataKey="user_id" 
                    stroke="#71717a" 
                    fontSize={10}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#71717a" 
                    fontSize={10} 
                    tickFormatter={formatCurrency}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px" }}
                    itemStyle={{ color: "#e4e4e7" }}
                    labelStyle={{ color: "#a1a1aa", fontWeight: "bold", fontSize: "11px" }}
                    formatter={(value: any) => [`$${parseFloat(value).toLocaleString()}`, "Transaction Value"]}
                  />
                  <Bar dataKey="totalAmount" fill="#10b981" radius={[4, 4, 0, 0]}>
                    {financialData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS.emerald[index % COLORS.emerald.length]} className="cursor-pointer hover:opacity-80 transition-opacity" />
                    ))}
                  </Bar>
                </BarChart>
              ) : activeChartTab === "roles" ? (
                <PieChart>
                  <Pie
                    data={roleData}
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    onClick={(state: any) => {
                      if (state && state.name) {
                        const nameStr = String(state.name);
                        onSelectFilter(nameStr === "Management" ? "Manager" : nameStr === "Terminated" ? "Terminated" : nameStr);
                      }
                    }}
                  >
                    {roleData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS.roleColors[index % COLORS.roleColors.length]} className="cursor-pointer hover:opacity-80 transition-opacity" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px" }}
                    itemStyle={{ color: "#e4e4e7" }}
                    formatter={(value: any) => [`${value} logs`, "Activity Density"]}
                  />
                  <Legend 
                    layout="horizontal" 
                    verticalAlign="bottom" 
                    align="center"
                    wrapperStyle={{ fontSize: "10px", color: "#a1a1aa" }}
                  />
                </PieChart>
              ) : activeChartTab === "resources" ? (
                <BarChart
                  layout="vertical"
                  data={resourceData}
                  margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
                  onClick={(state: any) => {
                    if (state && state.activePayload && state.activePayload[0]) {
                      const payload = state.activePayload[0].payload;
                      // Convert space back to underscore if needed for filter
                      onSelectFilter(String(payload.resource).split(" ").join("_"));
                    }
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                  <XAxis type="number" stroke="#71717a" fontSize={10} tickLine={false} />
                  <YAxis 
                    type="category" 
                    dataKey="resource" 
                    stroke="#71717a" 
                    fontSize={10} 
                    width={100}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px" }}
                    itemStyle={{ color: "#e4e4e7" }}
                    formatter={(value: any) => [`${value} operations`, "Activity Count"]}
                  />
                  <Bar dataKey="events" fill="#0284c7" radius={[0, 4, 4, 0]}>
                    {resourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS.roleColors[index % COLORS.roleColors.length]} className="cursor-pointer hover:opacity-80 transition-opacity" />
                    ))}
                  </Bar>
                </BarChart>
              ) : (
                <BarChart
                  data={threatData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                  onClick={(state: any) => {
                    if (state && state.activePayload && state.activePayload[0]) {
                      const payload = state.activePayload[0].payload;
                      onSelectFilter(String(payload.name));
                    }
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis dataKey="name" stroke="#71717a" fontSize={10} tickLine={false} />
                  <YAxis stroke="#71717a" fontSize={10} tickLine={false} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px" }}
                    itemStyle={{ color: "#e4e4e7" }}
                    formatter={(value: any) => [`${value} active breaches`, "Count"]}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {threatData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={getThreatColor(entry.name)} 
                        className="cursor-pointer hover:opacity-80 transition-opacity"
                      />
                    ))}
                  </Bar>
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Side: Quick Diagnostic Metrics Panel (1/4 width) */}
        <div className="space-y-4">
          
          <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-4 flex items-center gap-3.5 shadow-sm">
            <div className="bg-emerald-950/40 text-emerald-400 p-2.5 rounded-lg border border-emerald-800/40 shrink-0">
              <DollarSign className="h-5 w-5" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block">{t ? t.analyticsMetricAvgSize : "Avg Transaction Size"}</span>
              <span className="text-sm font-bold text-zinc-100 block font-mono truncate">
                ${avgTxAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-4 flex items-center gap-3.5 shadow-sm">
            <div className="bg-blue-950/40 text-blue-400 p-2.5 rounded-lg border border-blue-800/40 shrink-0">
              <Users className="h-5 w-5" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block">{t ? t.analyticsMetricMaxEntity : "Max Transacting Entity"}</span>
              <span className="text-sm font-bold text-zinc-100 block font-mono truncate">
                {maxTxRow.user}
              </span>
              <span className="text-[8px] text-zinc-400 block font-mono">
                (${maxTxRow.value.toLocaleString()})
              </span>
            </div>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-4 flex items-center gap-3.5 shadow-sm">
            <div className={`p-2.5 rounded-lg border shrink-0 ${
              scanResults.length > 0 || localThreatCount > 0
                ? "bg-red-950/40 text-red-400 border-red-800/40"
                : "bg-emerald-950/40 text-emerald-400 border-emerald-800/40"
            }`}>
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block">{t ? t.analyticsMetricThreatScore : "Continuous Threat Score"}</span>
              <span className="text-sm font-bold text-zinc-100 block font-mono flex items-center gap-1.5 flex-wrap">
                {scanResults.length > 0 ? (
                  <span className="text-red-400 animate-pulse">{Math.min(100, scanResults.length * 25)}/100 {t ? t.threatRisk : "Risk"}</span>
                ) : localThreatCount > 0 ? (
                  <>
                    <span className="text-amber-400 animate-pulse">{Math.min(100, localThreatCount * 25)}/100</span>
                    <span className="text-[8px] bg-amber-950/80 text-amber-300 border border-amber-800/40 px-1 py-0.5 rounded leading-none font-sans font-bold uppercase tracking-wider">
                      {t ? t.threatPotential : "Potential"}
                    </span>
                  </>
                ) : (
                  <span className="text-emerald-400">0/100 ({t ? t.threatClean : "Clean"})</span>
                )}
              </span>
            </div>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-4 flex items-center gap-3.5 shadow-sm">
            <div className="bg-zinc-950 text-zinc-400 p-2.5 rounded-lg border border-zinc-800 shrink-0">
              <Database className="h-5 w-5" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block">{t ? t.analyticsMetricPolicyStandard : "Audit Policy Standard"}</span>
              <span className="text-xs font-bold text-zinc-300 block">
                SOC2-CC7 / SOX-404
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
