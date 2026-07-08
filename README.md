# 🛡️ FinTech IT Audit & Separation-of-Duties (SoD) Risk Scanner

[![React](https://img.shields.io/badge/React-18%2B-blue?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-purple?logo=vite&logoColor=white)](https://vite.dev/)
[![Express](https://img.shields.io/badge/Express-4.x-lightgrey?logo=express&logoColor=white)](https://expressjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Streamlit](https://img.shields.io/badge/Streamlit-1.x-FF4B4B?logo=streamlit&logoColor=white)](https://streamlit.io/)
[![Google Gemini API](https://img.shields.io/badge/Google_Gemini-Cognitive_Core-orange?logo=google-gemini&logoColor=white)](https://ai.google.dev/)

An enterprise-grade, dual-engine **Continuous Controls Monitoring (CCM)** and **IT Audit Compliance Platform** designed for high-frequency financial ledgers, banking transaction gateways, and sensitive system logs. 

This repository implements a production-ready compliance scanner that integrates **high-reasoning Large Language Models (LLMs)** with **deterministic local heuristics** to autonomously audit event streams for separation-of-duty (SoD) breaches, unauthorized access, and structuring anomalies.

---

## 🌟 Highlights for Recruiters & CV Portfolios

*   **Dual Architecture (Full-Stack TypeScript + Python/Streamlit):** Built as a robust web application for enterprise teams, alongside a companion data-science python sandbox for rapid simulation and control modeling.
*   **Cognitive AI Core:** Features server-side integration with the modern `@google/genai` TypeScript SDK (utilizing **Gemini 1.5 Pro & Flash** models in **JSON Schema Mode**) to reconstruct and audit multi-row event chains.
*   **Hybrid Intelligence:** Standardized on a high-availability architecture with **local deterministic rule-based fallback**, ensuring zero compliance auditing downtime if the external cloud services are offline.
*   **Active Remediation Workflows:** Not only flags breaches but acts on them—providing automatic security email drafting and simulated **IAM Privilege Revocation CLI SSH terminals**.

---

## 🛠️ Compliance and Audit Context

In internal control frameworks (**COSO, SOX Section 404, SOC2 CC6.3, Basel III, and ISO 27001**), financial institutions are legally mandated to enforce strict operational guards. This scanner targets **six critical risk domains**:

1.  **Separation-of-Duties (SoD) Bypass:** Detecting when a single identity initiates *and* subsequently approves the same high-value transaction (violating dual-control standards).
2.  **Ex-Employee/Terminated User Access:** Flagging actions performed by deprovisioned, inactive, or terminated employees (IAM lifecycle gap).
3.  **Split-Transaction Structuring (Smurfing):** Spotting consecutive, split transactions occurring within short time windows designed to stay just under compliance reporting thresholds (e.g., $100,000 limits).
4.  **Suspicious Off-Hours & Weekend Operations:** Uncovering high-level write/modify instructions performed on weekends or outside standard working hours on critical ledger systems.
5.  **Impossible Travel:** Reconciling geo-location or IP-routing speeds that imply concurrent authentication from geographically remote locations (compromised accounts).
6.  **Privilege Creep:** Detecting anomalies where low-clearance accounts (e.g., interns, dormant accounts) execute administrative or direct ledger writes.

---

## 📐 System Architecture

```
                                  +-----------------------+
                                  |   Banking Logs CSV    |
                                  +-----------+-----------+
                                              |
                       +----------------------+----------------------+
                       |                                             |
                       v                                             v
        +--------------+--------------+               +--------------+--------------+
        |   Full-Stack Web Portal     |               |    Python Data Sandbox      |
        |  (React 18 + Vite + TS)     |               |     (Streamlit + Pandas)    |
        +--------------+--------------+               +--------------+--------------+
                       |                                             |
                       v                                             v
        +--------------+--------------+               +--------------+--------------+
        |    Express Backend Server   |               |   Pandas Data Processing    |
        +--------------+--------------+               +--------------+--------------+
                       |                                             |
        +--------------+---------------+                             |
        |  Multi-Format File Parser    |                             |
        | (CSV, DOCX, PDF, XLSX, TXT)  |                             |
        +--------------+---------------+                             |
                       |                                             |
                       +----------------------+----------------------+
                                              |
                                              v
                             +----------------+----------------+
                             |     Hybrid Auditing Engine      |
                             +--------+---------------+--------+
                                      |               |
                                      v               v
                        +-------------+----+    +-----+-------------+
                        |  Google Gemini   |    |    Deterministic  |
                        | Cognitive Core   |    |  Heuristics Engine|
                        | (JSON Schema Mode) |  |   (Local Offline) |
                        +-------------+----+    +-----+-------------+
                                      |               |
                                      +-------+-------+
                                              |
                                              v
                              +---------------+---------------+
                              |    Continuous Risk Dashboard  |
                              +---------------+---------------+
                                              |
                        +---------------------+---------------------+
                        |                                           |
                        v                                           v
         +--------------+--------------+             +--------------+--------------+
         |   Auto-Mitigation Alerts    |             |   SSH IAM Active Lockdown   |
         |  (Transactional Emails)     |             |  (Simulated Revocations)    |
         +-----------------------------+             +-----------------------------+
```

---

## 🚀 Key Features

### 💻 Enterprise Web Portal (TypeScript)
*   **Interactive Compliance Workspace:** Dynamic ledger views, visual color-coded risk alerts, and customizable search filters.
*   **Flexible Control Setup:** Configurable thresholds (high-value limits), custom dangerous user keywords, custom critical systems lists, and off-hour offsets.
*   **Multi-Format Ingestion Engine:** Server-side file parsers that handle CSV, TXT, Excel (`.xlsx`), Word (`.docx`, `.doc`), and PDF banking trails.
*   **Advanced Theme Configuration:** High-contrast Dark Cosmic and Pristine Light mode layouts tailored for compliance screens.

### 🧪 Data Science Sandbox (Python)
*   **Streamlit Interactive App:** Complete data science implementation showcasing Pandas data manipulation, column mapping reconciliation, and real-time event stats tracking.
*   **Local Rule-Based Emulation:** Demonstrates pure Python data munging algorithms that mimic complex audit rules mathematically.

---

## ⚙️ Setup and Installation

### Prerequisites
*   Node.js (v18+)
*   Python (3.10+)
*   Google AI Studio Gemini API Key (Optional; required for LLM scanning)

### 1. Web Portal (React/Vite + Express Server)

1. Clone or navigate to the workspace:
   ```bash
   cd /app/applet
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Set up environment variables. Create a `.env` file (referencing `.env.example`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. Start the full-stack server (runs Express and Vite on Port `3000`):
   ```bash
   npm run dev
   ```
5. Open your browser to `http://localhost:3000`.

### 2. Companion Data Sandbox (Streamlit)

1. Install Python dependencies:
   ```bash
   pip install streamlit pandas google-generativeai
   ```
2. Run the Streamlit application:
   ```bash
   streamlit run app.py
   ```
3. Paste your Gemini API Key directly into the sidebar to activate LLM-powered auditing.

---

## 📝 Recommended Resume / CV Descriptions

*Copy and adapt these lines for your Resume or LinkedIn profile to stand out to fintech, advisory, and cybersecurity hiring teams:*

### **FinTech Compliance & IT Audit Automation Platform | React, TypeScript, Express, Python, Gemini AI, Pandas**
*   **System Architecture:** Designed and implemented a production-ready dual-engine Continuous Controls Monitoring (CCM) platform processing multi-column financial ledger streams via a React 18/TypeScript SPA and an Express backend.
*   **Autonomous Compliance Parsing:** Integrated Google Gemini 1.5 Pro via the server-side `@google/genai` SDK in JSON Schema Mode, enabling zero-shot parsing of irregular transaction logs and intelligent multi-row auditing (SoD violations, structuring/smurfing, and privilege creep).
*   **Hybrid Reliability Design:** Developed a local deterministic heuristic fallback engine in TypeScript and Python (Pandas) to guarantee 100% platform availability during high-throughput workloads or external API outages.
*   **Security Remediation Controls:** Engineered active defense integrations including simulated SSH privilege revocation scripts and automated transactional compliance alert drafting, reducing response times for critical control overrides from hours to seconds.

---

## 🛡️ License

Developed as an advanced academic and portfolio demonstration for enterprise-grade IT auditing automation. Shared and deployed under standard software guidelines. For inquiries, feel free to contact the developer.
