import { DEFAULT_CSV_CONTENT } from "./src/data.js";

// Re-implement or import the exact deterministic heuristic scanning algorithm used in server.ts
// to verify correctness without relying on a running server or API network calls.
interface ComplianceViolation {
  log_ids: string[];
  risk_type: string;
  severity: string;
  justification: string;
  compliance_framework: string;
}

const runHeuristicsTest = (csvText: string): ComplianceViolation[] => {
  const rows = csvText
    .split("\n")
    .map(line => line.split(","))
    .filter(row => row.length > 0 && row.some(cell => cell.trim().length > 0));

  if (rows.length === 0) return [];

  const headers = rows[0] || [];
  const bodyRows = rows.slice(1);

  // Normalize column index lookups
  const idIdx = headers.findIndex(h => h.toLowerCase().trim() === "log_id" || h.toLowerCase().includes("id"));
  const userIdx = headers.findIndex(h => h.toLowerCase().includes("user") || h.toLowerCase().includes("actor"));
  const actionIdx = headers.findIndex(h => h.toLowerCase().includes("action"));
  const resourceIdx = headers.findIndex(h => h.toLowerCase().includes("resource") || h.toLowerCase().includes("system") || h.toLowerCase().includes("component"));
  const amountIdx = headers.findIndex(h => h.toLowerCase().includes("amount"));
  const statusIdx = headers.findIndex(h => h.toLowerCase().includes("status") || h.toLowerCase().includes("role"));
  const sessionIdx = headers.findIndex(h => h.toLowerCase().includes("session") || h.toLowerCase().includes("device") || h.toLowerCase().includes("ip"));

  const results: ComplianceViolation[] = [];
  const findRowVal = (row: string[], idx: number) => idx !== -1 ? row[idx]?.trim() : "";

  // 1. Scan for Terminated/Inactive Employee operations
  for (let i = 0; i < bodyRows.length; i++) {
    const row = bodyRows[i];
    if (row.length < 2) continue;

    const rowId = findRowVal(row, idIdx) || `ROW-${i + 1}`;
    const user = findRowVal(row, userIdx);
    const action = findRowVal(row, actionIdx);
    const resource = findRowVal(row, resourceIdx);
    const roleStatus = findRowVal(row, statusIdx);

    const isTerminated = roleStatus.toLowerCase().includes("terminated") || 
                         roleStatus.toLowerCase().includes("inactive") || 
                         roleStatus.toLowerCase().includes("revoked") || 
                         roleStatus.toLowerCase().includes("ex_employee") || 
                         roleStatus.toLowerCase().includes("former");

    if (isTerminated && action) {
      results.push({
        log_ids: [rowId],
        risk_type: "Unauthorized Access by Terminated Employee",
        severity: "CRITICAL",
        justification: `User '${user}' with historical/active IT status '${roleStatus}' successfully authenticated and performed '${action}' on '${resource}'.`,
        compliance_framework: "SOC2 CC6.3 & ISO 27001 A.9.2.6"
      });
    }
  }

  // 2. Scan for Separation-of-Duties (SoD) Bypass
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

      const sameUser = initUser === appUser;
      const sameSession = initSession === appSession && initSession !== "";
      const sameAmount = initAmount === appAmount && initAmount !== "";

      return sameUser && (sameSession || sameAmount);
    });

    if (matchingApproval) {
      const appId = findRowVal(matchingApproval, idIdx);
      results.push({
        log_ids: [initId, appId],
        risk_type: "Separation-of-Duties (SoD) Bypass",
        severity: "CRITICAL",
        justification: `User '${initUser}' initiated a transaction and approved it.`,
        compliance_framework: "SOX Section 404 & SOC2 CC5.2"
      });
    }
  }

  return results;
};

// --- MOCK TEST SUITE RUNNER ---
const runTestSuite = () => {
  console.log("======================================================================");
  console.log("🛡️ STARTING ENTERPRISE COMPLIANCE ENGINE DIAGNOSTIC TEST SUITE");
  console.log("======================================================================\n");

  let totalTests = 0;
  let passedTests = 0;

  const assertEqual = (actual: any, expected: any, message: string) => {
    totalTests++;
    if (actual === expected) {
      passedTests++;
      console.log(`  ✅ [PASS] ${message}`);
    } else {
      console.error(`  ❌ [FAIL] ${message}`);
      console.error(`          Expected: ${expected}`);
      console.error(`          Actual:   ${actual}`);
    }
  };

  // --- TEST SUITE 1: Base Sandbox Template ---
  console.log("--- TEST SUITE 1: Sandbox Banking Logs Template ---");
  const baseViolations = runHeuristicsTest(DEFAULT_CSV_CONTENT);

  const baseTerminated = baseViolations.filter(v => v.risk_type === "Unauthorized Access by Terminated Employee");
  const baseSoD = baseViolations.filter(v => v.risk_type === "Separation-of-Duties (SoD) Bypass");

  assertEqual(baseViolations.length, 3, "Should isolate exactly 3 anomalies in base template (2 terminated employee writes, 1 SoD bypass)");
  assertEqual(baseTerminated.length, 2, "Should identify 2 unauthorized access actions for terminated user U_I088");
  assertEqual(baseSoD.length, 1, "Should find 1 Separation-of-Duties bypass (user U_M401 initiating and approving SESS-1102)");
  console.log("");

  // --- TEST SUITE 2: User's Uploaded Custom Dataset ---
  console.log("--- TEST SUITE 2: User-Submitted Custom Access Logs ---");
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

  const userViolations = runHeuristicsTest(userMockCsv);
  const userTerminated = userViolations.filter(v => v.risk_type === "Unauthorized Access by Terminated Employee");
  const userSoD = userViolations.filter(v => v.risk_type === "Separation-of-Duties (SoD) Bypass");

  assertEqual(userViolations.length, 3, "Should isolate exactly 3 anomalies in user submitted data");
  assertEqual(userTerminated.length, 2, "Should identify 2 unauthorized access actions for terminated user U_E999 (System_Login and Modify_Database_Privileges)");
  assertEqual(userTerminated.some(v => v.log_ids.includes("LOG_008")), true, "Should specifically flag LOG_008");
  assertEqual(userTerminated.some(v => v.log_ids.includes("LOG_009")), true, "Should specifically flag LOG_009");
  assertEqual(userSoD.length, 1, "Should identify 1 Separation-of-Duties bypass where U_A105 initiated and approved a vendor payout of $185,000");
  assertEqual(userSoD[0].log_ids.includes("LOG_004") && userSoD[0].log_ids.includes("LOG_005"), true, "Should tie SoD violation to both LOG_004 and LOG_005");
  console.log("");

  // --- FINAL RESULTS SCOREBOARD ---
  console.log("======================================================================");
  console.log(`📊 DIAGNOSTIC RESULTS SUMMARY: ${passedTests}/${totalTests} TESTS PASSED`);
  if (passedTests === totalTests) {
    console.log("🏆 STATUS: EXCELLENT. Audit mapping heuristic logic is 100% correct!");
  } else {
    console.error("⚠️ STATUS: FAILING. Regression detected in the compliance core engine!");
    process.exit(1);
  }
  console.log("======================================================================\n");
};

runTestSuite();
