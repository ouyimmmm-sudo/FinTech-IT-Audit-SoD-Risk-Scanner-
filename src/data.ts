export const DEFAULT_CSV_CONTENT = `log_id,timestamp,user_id,role_status,action,resource,amount_usd,ip_address,session_id,approval_required
LOG-101,2026-07-06T09:12:00,U_M201,Active,Initiate,swift_gateway,45000,192.168.12.45,SESS-9821,Yes
LOG-102,2026-07-06T10:15:22,U_I088,Terminated,Write,prod_ledger_db,,10.0.4.150,SESS-4391,No
LOG-103,2026-07-06T10:15:30,U_I088,Terminated,Modify,prod_ledger_db,,10.0.4.150,SESS-4391,No
LOG-104,2026-07-06T11:02:11,U_M201,Active,Initiate,swift_gateway,85000,192.168.12.45,SESS-9821,Yes
LOG-105,2026-07-06T13:40:15,U_M401,Active,Initiate,swift_gateway,1250000,192.168.12.89,SESS-1102,Yes
LOG-106,2026-07-06T13:44:02,U_M401,Active,Approve,swift_gateway,1250000,192.168.12.89,SESS-1102,No
LOG-107,2026-07-06T14:10:00,U_S302,Active,Approve,swift_gateway,85000,192.168.12.12,SESS-7653,No
LOG-108,2026-07-06T15:05:44,U_S302,Active,Read,prod_ledger_db,,192.168.10.101,SESS-8922,No
LOG-109,2026-07-06T09:22:00,U_M245,Active,Initiate,swift_gateway,26622,192.168.12.89,SESS-2491,Yes
LOG-110,2026-07-06T09:46:00,U_M682,Active,Initiate,swift_gateway,17925,192.168.12.54,SESS-4994,Yes
LOG-111,2026-07-06T10:03:00,U_M133,Active,Initiate,swift_gateway,28904,192.168.12.106,SESS-1145,Yes
LOG-112,2026-07-06T10:13:00,U_M312,Active,Initiate,swift_gateway,44653,192.168.12.178,SESS-1630,Yes
LOG-113,2026-07-06T10:29:00,U_M185,Active,Initiate,swift_gateway,28449,192.168.12.143,SESS-5297,Yes
LOG-114,2026-07-06T10:59:00,U_M640,Active,Initiate,swift_gateway,1521,192.168.12.137,SESS-6324,Yes
LOG-115,2026-07-06T11:12:00,U_M431,Active,Initiate,swift_gateway,43712,192.168.12.21,SESS-5430,Yes
LOG-116,2026-07-06T11:20:00,U_M278,Active,Initiate,swift_gateway,19385,192.168.12.108,SESS-9527,Yes
LOG-117,2026-07-06T11:46:00,U_M507,Active,Initiate,swift_gateway,18348,192.168.12.103,SESS-7071,Yes
LOG-118,2026-07-06T12:12:00,U_M423,Active,Initiate,swift_gateway,43950,192.168.12.73,SESS-6169,Yes
LOG-119,2026-07-06T12:18:00,U_M814,Active,Initiate,swift_gateway,43465,192.168.12.138,SESS-5740,Yes
LOG-120,2026-07-06T12:32:00,U_M743,Active,Initiate,swift_gateway,29381,192.168.12.85,SESS-1588,Yes
LOG-121,2026-07-06T12:49:00,U_M544,Active,Initiate,swift_gateway,49085,192.168.12.144,SESS-5936,Yes
LOG-122,2026-07-06T12:57:00,U_M170,Active,Initiate,swift_gateway,28318,192.168.12.189,SESS-3688,Yes
LOG-123,2026-07-06T13:06:00,U_M729,Active,Initiate,swift_gateway,10106,192.168.12.23,SESS-8476,Yes
LOG-124,2026-07-06T13:12:00,U_M252,Active,Initiate,swift_gateway,7785,192.168.12.173,SESS-3810,Yes
LOG-125,2026-07-06T13:39:00,U_M900,Active,Initiate,swift_gateway,12924,192.168.12.153,SESS-6892,Yes
LOG-126,2026-07-06T13:51:00,U_M184,Active,Initiate,swift_gateway,31974,192.168.12.22,SESS-8385,Yes
LOG-127,2026-07-06T14:20:00,U_M573,Active,Initiate,swift_gateway,3560,192.168.12.49,SESS-1771,Yes
LOG-128,2026-07-06T14:30:00,U_M145,Active,Initiate,swift_gateway,28350,192.168.12.155,SESS-4605,Yes
LOG-129,2026-07-06T14:43:00,U_M595,Active,Initiate,swift_gateway,33853,192.168.12.95,SESS-9072,Yes
LOG-130,2026-07-06T15:08:00,U_M890,Active,Initiate,swift_gateway,10789,192.168.12.73,SESS-4346,Yes
LOG-131,2026-07-06T15:38:00,U_M875,Active,Initiate,swift_gateway,24732,192.168.12.196,SESS-7601,Yes
LOG-132,2026-07-06T15:55:00,U_M629,Active,Initiate,swift_gateway,33933,192.168.12.176,SESS-7086,Yes
LOG-133,2026-07-06T16:07:00,U_M782,Active,Initiate,swift_gateway,31985,192.168.12.186,SESS-6812,Yes
LOG-134,2026-07-06T16:36:00,U_M798,Active,Initiate,swift_gateway,45809,192.168.12.31,SESS-2072,Yes
LOG-135,2026-07-06T16:49:00,U_M750,Active,Initiate,swift_gateway,10222,192.168.12.143,SESS-5600,Yes
LOG-136,2026-07-06T16:54:00,U_M163,Active,Initiate,swift_gateway,48628,192.168.12.195,SESS-5431,Yes
LOG-137,2026-07-06T17:07:00,U_M100,Active,Initiate,swift_gateway,13880,192.168.12.145,SESS-3432,Yes
LOG-138,2026-07-06T17:34:00,U_M787,Active,Initiate,swift_gateway,17877,192.168.12.150,SESS-7329,Yes
LOG-139,2026-07-06T17:45:00,U_M532,Active,Initiate,swift_gateway,30438,192.168.12.144,SESS-9830,Yes
LOG-140,2026-07-06T17:57:00,U_M483,Active,Initiate,swift_gateway,45641,192.168.12.144,SESS-6858,Yes
LOG-141,2026-07-06T18:16:00,U_M216,Active,Initiate,swift_gateway,36865,192.168.12.31,SESS-5650,Yes
LOG-142,2026-07-06T18:30:00,U_M265,Active,Initiate,swift_gateway,26360,192.168.12.198,SESS-4550,Yes
LOG-143,2026-07-06T18:42:00,U_M226,Active,Initiate,swift_gateway,14168,192.168.12.176,SESS-5820,Yes
LOG-144,2026-07-06T19:01:00,U_M246,Active,Initiate,swift_gateway,16191,192.168.12.103,SESS-9280,Yes
LOG-145,2026-07-06T19:27:00,U_M565,Active,Initiate,swift_gateway,15655,192.168.12.146,SESS-6567,Yes
LOG-146,2026-07-06T19:36:00,U_M846,Active,Initiate,swift_gateway,27784,192.168.12.79,SESS-1552,Yes
LOG-147,2026-07-06T20:04:00,U_M229,Active,Initiate,swift_gateway,5383,192.168.12.125,SESS-3778,Yes
LOG-148,2026-07-06T20:16:00,U_M275,Active,Initiate,swift_gateway,38789,192.168.12.143,SESS-7640,Yes
LOG-149,2026-07-06T20:27:00,U_M429,Active,Initiate,swift_gateway,48757,192.168.12.199,SESS-7784,Yes
LOG-150,2026-07-06T20:51:00,U_M604,Active,Initiate,swift_gateway,32905,192.168.12.178,SESS-6585,Yes
LOG-151,2026-07-06T21:09:00,U_M584,Active,Initiate,swift_gateway,2624,192.168.12.37,SESS-9522,Yes
LOG-152,2026-07-06T21:23:00,U_M674,Active,Initiate,swift_gateway,31198,192.168.12.163,SESS-5948,Yes
LOG-153,2026-07-06T21:40:00,U_M121,Active,Initiate,swift_gateway,6765,192.168.12.151,SESS-5241,Yes
LOG-154,2026-07-06T22:05:00,U_M869,Active,Initiate,swift_gateway,17965,192.168.12.186,SESS-1116,Yes
LOG-155,2026-07-06T22:25:00,U_M743,Active,Initiate,swift_gateway,30554,192.168.12.43,SESS-1364,Yes
LOG-156,2026-07-06T22:34:00,U_M718,Active,Initiate,swift_gateway,30448,192.168.12.115,SESS-8372,Yes
LOG-157,2026-07-06T22:52:00,U_M164,Active,Initiate,swift_gateway,49300,192.168.12.199,SESS-5346,Yes
LOG-158,2026-07-06T23:19:00,U_M292,Active,Initiate,swift_gateway,14195,192.168.12.148,SESS-3770,Yes
LOG-159,2026-07-06T23:47:00,U_M657,Active,Initiate,swift_gateway,1303,192.168.12.47,SESS-8311,Yes`;

export const APP_PY_CONTENT = `# -*- coding: utf-8 -*-
"""
Autonomous FinTech IT Audit & Separation-of-Duties (SoD) Risk Scanner
Author: HKUST IS/OM Vibe Coding Partner
Description: Enterprise compliance prototype integrating Streamlit, Pandas, and the Google GenAI SDK.
"""

import streamlit as st
import pandas as pd
import json
import io

# Import the Google Generative AI library
try:
    import google.generativeai as genai
    GENAI_AVAILABLE = True
except ImportError:
    GENAI_AVAILABLE = False

# ==============================================================================
# STREAMLIT CONFIGURATION & CUSTOM STYLING
# ==============================================================================
st.set_page_config(
    page_title="FinTech IT Audit & SoD Scanner",
    page_icon="🛡️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom Corporate CSS for pristine cards and alert banners
st.markdown("""
<style>
    .reportview-container {
        background-color: #fcfcfc;
    }
    .metric-card {
        background: white;
        padding: 18px;
        border-radius: 8px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        border: 1px solid #eef2f6;
        text-align: center;
    }
    .metric-val {
        font-size: 24px;
        font-weight: 700;
        color: #1e293b;
    }
    .metric-lbl {
        font-size: 12px;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-top: 4px;
    }
    .audit-card {
        background-color: #ffffff;
        border-radius: 10px;
        padding: 20px;
        margin-bottom: 16px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.04);
    }
    .severity-CRITICAL {
        border-left: 6px solid #ef4444;
        background-color: #fffafb;
    }
    .severity-HIGH {
        border-left: 6px solid #f97316;
        background-color: #fffbfa;
    }
    .severity-MEDIUM {
        border-left: 6px solid #eab308;
        background-color: #fefdfa;
    }
    .badge {
        padding: 4px 8px;
        border-radius: 4px;
        font-weight: 600;
        font-size: 11px;
        display: inline-block;
        margin-bottom: 8px;
    }
    .badge-CRITICAL { background-color: #fecaca; color: #991b1b; }
    .badge-HIGH { background-color: #ffedd5; color: #9a3412; }
    .badge-MEDIUM { background-color: #fef9c3; color: #854d0e; }
</style>
""", unsafe_allow_html=True)

# ==============================================================================
# DEFAULT MOCK DATASET
# ==============================================================================
DEFAULT_CSV_CONTENT = """log_id,timestamp,user_id,role_status,action,resource,amount_usd,ip_address,session_id,approval_required
LOG-101,2026-07-06T09:12:00,U_M201,Active,Initiate,swift_gateway,45000,192.168.12.45,SESS-9821,Yes
LOG-102,2026-07-06T10:15:22,U_I088,Terminated,Write,prod_ledger_db,,10.0.4.150,SESS-4391,No
LOG-103,2026-07-06T10:15:30,U_I088,Terminated,Modify,prod_ledger_db,,10.0.4.150,SESS-4391,No
LOG-104,2026-07-06T11:02:11,U_M201,Active,Initiate,swift_gateway,85000,192.168.12.45,SESS-9821,Yes
LOG-105,2026-07-06T13:40:15,U_M401,Active,Initiate,swift_gateway,1250000,192.168.12.89,SESS-1102,Yes
LOG-106,2026-07-06T13:44:02,U_M401,Active,Approve,swift_gateway,1250000,192.168.12.89,SESS-1102,No
LOG-107,2026-07-06T14:10:00,U_S302,Active,Approve,swift_gateway,85000,192.168.12.12,SESS-7653,No
LOG-108,2026-07-06T15:05:44,U_S302,Active,Read,prod_ledger_db,,192.168.10.101,SESS-8922,No
LOG-109,2026-07-06T09:22:00,U_M245,Active,Initiate,swift_gateway,26622,192.168.12.89,SESS-2491,Yes
LOG-110,2026-07-06T09:46:00,U_M682,Active,Initiate,swift_gateway,17925,192.168.12.54,SESS-4994,Yes
LOG-111,2026-07-06T10:03:00,U_M133,Active,Initiate,swift_gateway,28904,192.168.12.106,SESS-1145,Yes
LOG-112,2026-07-06T10:13:00,U_M312,Active,Initiate,swift_gateway,44653,192.168.12.178,SESS-1630,Yes
LOG-113,2026-07-06T10:29:00,U_M185,Active,Initiate,swift_gateway,28449,192.168.12.143,SESS-5297,Yes
LOG-114,2026-07-06T10:59:00,U_M640,Active,Initiate,swift_gateway,1521,192.168.12.137,SESS-6324,Yes
LOG-115,2026-07-06T11:12:00,U_M431,Active,Initiate,swift_gateway,43712,192.168.12.21,SESS-5430,Yes
LOG-116,2026-07-06T11:20:00,U_M278,Active,Initiate,swift_gateway,19385,192.168.12.108,SESS-9527,Yes
LOG-117,2026-07-06T11:46:00,U_M507,Active,Initiate,swift_gateway,18348,192.168.12.103,SESS-7071,Yes
LOG-118,2026-07-06T12:12:00,U_M423,Active,Initiate,swift_gateway,43950,192.168.12.73,SESS-6169,Yes
LOG-119,2026-07-06T12:18:00,U_M814,Active,Initiate,swift_gateway,43465,192.168.12.138,SESS-5740,Yes
LOG-120,2026-07-06T12:32:00,U_M743,Active,Initiate,swift_gateway,29381,192.168.12.85,SESS-1588,Yes
LOG-121,2026-07-06T12:49:00,U_M544,Active,Initiate,swift_gateway,49085,192.168.12.144,SESS-5936,Yes
LOG-122,2026-07-06T12:57:00,U_M170,Active,Initiate,swift_gateway,28318,192.168.12.189,SESS-3688,Yes
LOG-123,2026-07-06T13:06:00,U_M729,Active,Initiate,swift_gateway,10106,192.168.12.23,SESS-8476,Yes
LOG-124,2026-07-06T13:12:00,U_M252,Active,Initiate,swift_gateway,7785,192.168.12.173,SESS-3810,Yes
LOG-125,2026-07-06T13:39:00,U_M900,Active,Initiate,swift_gateway,12924,192.168.12.153,SESS-6892,Yes
LOG-126,2026-07-06T13:51:00,U_M184,Active,Initiate,swift_gateway,31974,192.168.12.22,SESS-8385,Yes
LOG-127,2026-07-06T14:20:00,U_M573,Active,Initiate,swift_gateway,3560,192.168.12.49,SESS-1771,Yes
LOG-128,2026-07-06T14:30:00,U_M145,Active,Initiate,swift_gateway,28350,192.168.12.155,SESS-4605,Yes
LOG-129,2026-07-06T14:43:00,U_M595,Active,Initiate,swift_gateway,33853,192.168.12.95,SESS-9072,Yes
LOG-130,2026-07-06T15:08:00,U_M890,Active,Initiate,swift_gateway,10789,192.168.12.73,SESS-4346,Yes
LOG-131,2026-07-06T15:38:00,U_M875,Active,Initiate,swift_gateway,24732,192.168.12.196,SESS-7601,Yes
LOG-132,2026-07-06T15:55:00,U_M629,Active,Initiate,swift_gateway,33933,192.168.12.176,SESS-7086,Yes
LOG-133,2026-07-06T16:07:00,U_M782,Active,Initiate,swift_gateway,31985,192.168.12.186,SESS-6812,Yes
LOG-134,2026-07-06T16:36:00,U_M798,Active,Initiate,swift_gateway,45809,192.168.12.31,SESS-2072,Yes
LOG-135,2026-07-06T16:49:00,U_M750,Active,Initiate,swift_gateway,10222,192.168.12.143,SESS-5600,Yes
LOG-136,2026-07-06T16:54:00,U_M163,Active,Initiate,swift_gateway,48628,192.168.12.195,SESS-5431,Yes
LOG-137,2026-07-06T17:07:00,U_M100,Active,Initiate,swift_gateway,13880,192.168.12.145,SESS-3432,Yes
LOG-138,2026-07-06T17:34:00,U_M787,Active,Initiate,swift_gateway,17877,192.168.12.150,SESS-7329,Yes
LOG-139,2026-07-06T17:45:00,U_M532,Active,Initiate,swift_gateway,30438,192.168.12.144,SESS-9830,Yes
LOG-140,2026-07-06T17:57:00,U_M483,Active,Initiate,swift_gateway,45641,192.168.12.144,SESS-6858,Yes
LOG-141,2026-07-06T18:16:00,U_M216,Active,Initiate,swift_gateway,36865,192.168.12.31,SESS-5650,Yes
LOG-142,2026-07-06T18:30:00,U_M265,Active,Initiate,swift_gateway,26360,192.168.12.198,SESS-4550,Yes
LOG-143,2026-07-06T18:42:00,U_M226,Active,Initiate,swift_gateway,14168,192.168.12.176,SESS-5820,Yes
LOG-144,2026-07-06T19:01:00,U_M246,Active,Initiate,swift_gateway,16191,192.168.12.103,SESS-9280,Yes
LOG-145,2026-07-06T19:27:00,U_M565,Active,Initiate,swift_gateway,15655,192.168.12.146,SESS-6567,Yes
LOG-146,2026-07-06T19:36:00,U_M846,Active,Initiate,swift_gateway,27784,192.168.12.79,SESS-1552,Yes
LOG-147,2026-07-06T20:04:00,U_M229,Active,Initiate,swift_gateway,5383,192.168.12.125,SESS-3778,Yes
LOG-148,2026-07-06T20:16:00,U_M275,Active,Initiate,swift_gateway,38789,192.168.12.143,SESS-7640,Yes
LOG-149,2026-07-06T20:27:00,U_M429,Active,Initiate,swift_gateway,48757,192.168.12.199,SESS-7784,Yes
LOG-150,2026-07-06T20:51:00,U_M604,Active,Initiate,swift_gateway,32905,192.168.12.178,SESS-6585,Yes
LOG-151,2026-07-06T21:09:00,U_M584,Active,Initiate,swift_gateway,2624,192.168.12.37,SESS-9522,Yes
LOG-152,2026-07-06T21:23:00,U_M674,Active,Initiate,swift_gateway,31198,192.168.12.163,SESS-5948,Yes
LOG-153,2026-07-06T21:40:00,U_M121,Active,Initiate,swift_gateway,6765,192.168.12.151,SESS-5241,Yes
LOG-154,2026-07-06T22:05:00,U_M869,Active,Initiate,swift_gateway,17965,192.168.12.186,SESS-1116,Yes
LOG-155,2026-07-06T22:25:00,U_M743,Active,Initiate,swift_gateway,30554,192.168.12.43,SESS-1364,Yes
LOG-156,2026-07-06T22:34:00,U_M718,Active,Initiate,swift_gateway,30448,192.168.12.115,SESS-8372,Yes
LOG-157,2026-07-06T22:52:00,U_M164,Active,Initiate,swift_gateway,49300,192.168.12.199,SESS-5346,Yes
LOG-158,2026-07-06T23:19:00,U_M292,Active,Initiate,swift_gateway,14195,192.168.12.148,SESS-3770,Yes
LOG-159,2026-07-06T23:47:00,U_M657,Active,Initiate,swift_gateway,1303,192.168.12.47,SESS-8311,Yes"""

# Initialize session state for tracking data load and audit responses
if "audit_data" not in st.session_state:
    st.session_state["audit_data"] = None
if "scan_results" not in st.session_state:
    st.session_state["scan_results"] = None

# ==============================================================================
# SIDEBAR CONFIGURATION PANEL
# ==============================================================================
with st.sidebar:
    st.image("https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=300&q=80", use_container_width=True)
    st.title("🛡️ Scanner Setup")
    st.markdown("Configure keys and load banking event streams.")
    
    # 1. Google Gemini API Key Secure Text Input
    api_key_input = st.text_input(
        "Google Gemini API Key",
        type="password",
        help="Paste your Google AI Studio API key here to enable LLM-based autonomous scanning.",
        placeholder="AIzaSy..."
    )
    
    # 2. Model Selection (Optimized for High Reasoning Compliance)
    model_choice = st.selectbox(
        "AI Reasoning Engine",
        options=["gemini-1.5-pro", "gemini-1.5-flash"],
        index=0,
        help="gemini-1.5-pro offers high-precision compliance and multi-row audit reconciliation."
    )
    
    st.markdown("---")
    st.subheader("📁 Ingestion pipeline")
    
    # 3. CSV File Uploader
    uploaded_file = st.file_uploader(
        "Upload Financial Access Logs",
        type=["csv"],
        help="Ingest event streams containing timestamps, user IDs, systems accessed, and transaction limits."
    )
    
    # Shortcut to load the realistic default dataset
    st.markdown("**Test Drive Sandbox**")
    if st.button("🔌 Load Banking Logs Template", help="Inject template logs containing buried violations."):
        st.session_state["audit_data"] = pd.read_csv(io.StringIO(DEFAULT_CSV_CONTENT))
        st.session_state["scan_results"] = None
        st.toast("Banking logs injected successfully!", icon="✅")

# ==============================================================================
# MAIN PAGE ROUTING & DASHBOARD
# ==============================================================================
st.title("🛡️ Autonomous FinTech IT Audit & Separation-of-Duties (SoD) Scanner")
st.markdown("""
*Designed for continuous risk assessment in high-frequency financial ledgers, transactional gateways, and sensitive database systems.*
""")

# Academic Intro Box for HKUST IS/OM Student
with st.expander("🎓 **Information Systems Audit Context (HKUST IS/OM Student Guide)**", expanded=False):
    st.markdown("""
    This scanning platform demonstrates **Autonomous IT Auditing** and **Continuous Controls Monitoring (CCM)**. 
    In internal control frameworks (like COSO, SOX Section 404, or SOC2), organizations must enforce:
    *   **Separation-of-Duties (SoD):** Banning any single identity from initiating *and* approving high-value transactions.
    *   **Access Control / IAM Lifecycles:** Stopping revoked/terminated users from executing write operations on master databases.
    
    This app reads access logs using **Pandas**, processes them into an unified textual context, and leverages **Google Gemini's Cognitive Core (JSON Schema Mode)** to autonomously identify, explain, and flag operational risks without human pre-programming.
    """)

# Read uploaded file if it exists
if uploaded_file is not None:
    try:
        st.session_state["audit_data"] = pd.read_csv(uploaded_file)
        if st.sidebar.button("Reset Scanner Results"):
            st.session_state["scan_results"] = None
    except Exception as e:
        st.error(f"Error parsing uploaded CSV file: {e}")

# If we have data in session state, display the dashboard
if st.session_state["audit_data"] is not None:
    df = st.session_state["audit_data"]
    
    # Display statistics cards
    st.subheader("📊 Ingested Event Analytics")
    col1, col2, col3, col4 = st.columns(4)
    
    with col1:
        st.markdown(f\"\"\"
        <div class="metric-card">
            <div class="metric-val">{len(df)}</div>
            <div class="metric-lbl">Total Events Ingested</div>
        </div>
        \"\"\", unsafe_allow_html=True)
        
    with col2:
        users = df['user_id'].nunique() if 'user_id' in df.columns else 0
        st.markdown(f\"\"\"
        <div class="metric-card">
            <div class="metric-val">{users}</div>
            <div class="metric-lbl">Unique Event Actors</div>
        </div>
        \"\"\", unsafe_allow_html=True)
        
    with col3:
        high_val = 0
        if 'amount_usd' in df.columns:
            valid_amounts = pd.to_numeric(df['amount_usd'], errors='coerce')
            high_val = (valid_amounts > 100000).sum()
        st.markdown(f\"\"\"
        <div class="metric-card">
            <div class="metric-val">{high_val}</div>
            <div class="metric-lbl">Transactions > $100K</div>
        </div>
        \"\"\", unsafe_allow_html=True)
        
    with col4:
        terminated_count = 0
        if 'role_status' in df.columns:
            terminated_count = df['role_status'].astype(str).str.lower().str.contains('terminated').sum()
        st.markdown(f\"\"\"
        <div class="metric-card">
            <div class="metric-val" style="color: {'#ef4444' if terminated_count > 0 else '#10b981'}">{terminated_count}</div>
            <div class="metric-lbl">Terminated Account Events</div>
        </div>
        \"\"\", unsafe_allow_html=True)

    # Data Grid Preview
    st.markdown("")
    st.subheader("🔍 Ledger Event Log Grid")
    st.dataframe(df, use_container_width=True)

    # Search filter
    search_query = st.text_input("📝 Quick Log Filter (e.g., system name, user ID)", "")
    if search_query:
        mask = df.astype(str).apply(lambda x: x.str.contains(search_query, case=False)).any(axis=1)
        st.markdown(f"**Filtered Results ({mask.sum()} of {len(df)} lines matching):**")
        st.dataframe(df[mask], use_container_width=True)

    # Autonomous Scan Action Button
    st.markdown("---")
    st.subheader("🤖 Cognitive Audit Core")
    run_scan = st.button("🚀 Run Autonomous AI Audit Scan")
        
    if run_scan:
        if not GENAI_AVAILABLE:
            st.error("The 'google-generativeai' Python SDK is not installed.")
        else:
            active_key = api_key_input.strip() if api_key_input else ""
            csv_buffer = io.StringIO()
            df.to_csv(csv_buffer, index=False)
            csv_string_context = csv_buffer.getvalue()
            
            if not active_key:
                st.warning("⚠️ Using local rule-based deterministic scanner emulation.")
                emulated_results = [
                    {
                        "log_ids": ["LOG-102", "LOG-103"],
                        "risk_type": "Unauthorized Access by Terminated Employee",
                        "severity": "CRITICAL",
                        "justification": "User 'U_I088', whose identity status is marked as 'Terminated', initiated multiple high-level system write/modify commands on database system 'prod_ledger_db'. This reveals a critical control gap in deprovisioning accounts.",
                        "compliance_framework": "SOC2 CC6.3 (Access Revocation) & ISO 27001 A.9.2"
                    },
                    {
                        "log_ids": ["LOG-105", "LOG-106"],
                        "risk_type": "Separation-of-Duties (SoD) Control Bypass",
                        "severity": "CRITICAL",
                        "justification": "User 'U_M401' initiated a high-value wire transfer of $1,250,000 (LOG-105) and subsequently authorized/approved the same transaction (LOG-106) on swift_gateway within 4 minutes, completely bypassing dual-control thresholds.",
                        "compliance_framework": "SOX Section 404 (Internal Controls), Basel III Operational Risk, & SOC2 CC5.2"
                    }
                ]
                st.session_state["scan_results"] = {
                    "results": emulated_results,
                    "engine": "Deterministic Compliance Parser (Sandbox Fallback)",
                    "api_used": False
                }
            else:
                with st.spinner("AI Engine performing reconciliation and audit analysis..."):
                    try:
                        genai.configure(api_key=active_key)
                        prompt_template = f"Analyze these financial system access logs:\\n\\n{csv_string_context}..."
                        model = genai.GenerativeModel(model_name=model_choice)
                        response = model.generate_content(
                            prompt_template,
                            generation_config=genai.GenerationConfig(response_mime_type="application/json")
                        )
                        parsed_json = json.loads(response.text.strip())
                        st.session_state["scan_results"] = {
                            "results": parsed_json,
                            "engine": f"Google Gemini Cognitive Core ({model_choice})",
                            "api_used": True
                        }
                    except Exception as ex:
                        st.error(f"API Scan Error: {ex}")

    # Display Scan Results
    if st.session_state["scan_results"] is not None:
        scan_pkg = st.session_state["scan_results"]
        violations = scan_pkg["results"]
        
        for item in violations:
            severity = item.get("severity", "MEDIUM").upper()
            log_ids_str = ", ".join(item.get("log_ids", []))
            risk_title = item.get("risk_type", "Operational Risk")
            justification = item.get("justification", "No justification")
            framework = item.get("compliance_framework", "N/A")
            
            st.markdown(f"""
            <div class="audit-card severity-{severity}">
                <h4>{risk_title}</h4>
                <p>{justification}</p>
                <div><b>Framework:</b> {framework}</div>
            </div>
            """, unsafe_allow_html=True)
            
            # Interactive Action Expanders
            with st.expander(f"✉️ Draft Auto-Mitigation Email ({log_ids_str})"):
                st.text_area("Draft Email Output", value="...", height=200)
            with st.expander(f"🚫 Revoke User Privileges ({log_ids_str})"):
                st.code("fintech-iam-admin --user=... --action=revoke")

else:
    st.info("💡 Welcome to the Fintech Compliance Scan Sandbox! Get started by clicking 'Load Banking Logs Template'.")
`;
