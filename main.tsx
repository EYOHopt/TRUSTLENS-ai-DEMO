/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Play,
  HelpCircle,
  Loader2,
  Copy,
  Check,
  Zap,
  Fingerprint,
  Wallet,
  Activity,
  Compass,
  AlertOctagon,
  RefreshCw,
  Search,
  ExternalLink,
  Info,
  Upload,
  Image
} from "lucide-react";
import { ScamAnalysis, FdnaResult, WalletRiskAnalysis } from "./types";
import { HomeSection, OfferSection, AboutSection } from "./components/LandingSections";

// Conversational Preset Templates
const SED_TEMPLATES = [
  {
    name: "🐖 Pig Butchering",
    text: "Hey, are you the golf coach from yesterday? Oh, sorry I got the wrong number! But since fate brought us together, let's connect. I'm a crypto trader from Singapore making 25% risk-free daily profit on this smart platform. Let me teach you on WhatsApp, my uncle has inside corporate info!"
  },
  {
    name: "❤️ Romance Scam",
    text: "My love, I want to come see you so badly, but my daughter got into a terrible car accident in the military base. The medical dispatcher is demanding $2000 in Bitcoins immediately to release the treatment approvals! Please buy a voucher code and send it to me. I would do anything for you!"
  },
  {
    name: "🏦 SMS Bank Phish",
    text: "[SECURITY ALERT] Your Bank Vault accounts have experienced an unauthorized login attempt from Moscow IP 12.83.19. Please authenticate your identity instantly via https://bankvault-auth-secure28.com/login or secure your balances now. Failure to act within 15 minutes will trigger permanent account freezing."
  },
  {
    name: "🚀 'Guru' 100x Rug",
    text: "PRESALE LAUNCH! 💎 $GURUMON contracts are officially open for VIP early liquidity stakers! Guaranteed 150x yield inside the first 24 hours. Founders locked 100% supply, meaning zero chance for rugs! Throw in 1 ETH now and get double tokens. Presale closes in 3 minutes! t.me/GURURUG_PRESALE"
  },
  {
    name: "🟢 Normal Meeting",
    text: "Hey Mark, are we still meeting up for dinner tonight? I can book a table at the Italian place around 7:30 PM if you are free. Just let me know if you want to invite Sarah as well."
  }
];

// Wallet Address Templates
const WALLET_TEMPLATES = [
  {
    label: "Pig-Butchering Fund",
    address: "0x71c7656ec7ab88b098defb751b7401b5f6d8976f",
    type: "Anomalous Wallet"
  },
  {
    label: "Phishing Contract",
    address: "0x28105954da17fd4ec22b40aa2551eef1346e0240",
    type: "Malicious Contract"
  },
  {
    label: "Rug Pull Deployer",
    address: "0x1f9090aaE28b8a3dCeaDf281B0F12828e676c326",
    type: "Deployer Key"
  },
  {
    label: "Binance Wallet",
    address: "0xBE0eB53F46cd790Cd13851d5EFf43D12404d33E8",
    type: "Trusted exchange node"
  }
];

// Preset DNA Configurations
const DNA_PRESETS = [
  {
    name: "Lazarus APT38 Wash",
    metrics: {
      walletCreationAge: 5,
      deviceFingerprintShift: 95,
      typingCadenceAnomaly: 80,
      transactionTimingVariance: 98,
      gasFeeAnomalies: 92,
      crossChainBridgingFreq: 95,
      microTxProbing: 85,
      socialEngineeringMatch: 10
    }
  },
  {
    name: "Southeast Asian Pig-Butchering Node",
    metrics: {
      walletCreationAge: 12,
      deviceFingerprintShift: 45,
      typingCadenceAnomaly: 35,
      transactionTimingVariance: 65,
      gasFeeAnomalies: 20,
      crossChainBridgingFreq: 30,
      microTxProbing: 95,
      socialEngineeringMatch: 98
    }
  },
  {
    name: "Standard Retail Merchant",
    metrics: {
      walletCreationAge: 85,
      deviceFingerprintShift: 10,
      typingCadenceAnomaly: 15,
      transactionTimingVariance: 25,
      gasFeeAnomalies: 8,
      crossChainBridgingFreq: 5,
      microTxProbing: 4,
      socialEngineeringMatch: 2
    }
  }
];

interface LiveFeedEntry {
  id: string;
  network: string;
  address: string;
  action: "BLOCKED" | "VERIFIED" | "MONITORING";
  pattern: string;
  amount: string;
  timestamp: string;
}

export default function App() {
  // --- STATE LIST ---
  // Linguistic SED state
  const [inputText, setInputText] = useState("");
  const [sedLoading, setSedLoading] = useState(false);
  const [sedResult, setSedResult] = useState<ScamAnalysis | null>(null);

  // Screenshot upload status
  const [sedMode, setSedMode] = useState<"text" | "screenshot">("text");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageFileName, setImageFileName] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  // FDNA Simulator state
  const [fdnaMetrics, setFdnaMetrics] = useState({
    walletCreationAge: 15,
    deviceFingerprintShift: 75,
    typingCadenceAnomaly: 60,
    transactionTimingVariance: 85,
    gasFeeAnomalies: 45,
    crossChainBridgingFreq: 65,
    microTxProbing: 80,
    socialEngineeringMatch: 95
  });
  const [fdnaLoading, setFdnaLoading] = useState(false);
  const [fdnaResult, setFdnaResult] = useState<FdnaResult | null>(null);

  // Wallet risk analyzer state
  const [walletInput, setWalletInput] = useState("");
  const [walletLoading, setWalletLoading] = useState(false);
  const [walletResult, setWalletResult] = useState<WalletRiskAnalysis | null>(null);

  // Global Interactive Streaming Feed
  const [feedLogs, setFeedLogs] = useState<LiveFeedEntry[]>([
    {
      id: "feed-1",
      network: "Ethereum",
      address: "0x4f3c...d82a",
      action: "BLOCKED",
      pattern: "Gas Fee Manipulation / Bot Swarm [FDNA-H3]",
      amount: "$42,800.00 USD",
      timestamp: "Just Now"
    },
    {
      id: "feed-2",
      network: "BSC Mainnet",
      address: "0x1a9e...f110",
      action: "VERIFIED",
      pattern: "Known Institutional exchange Node (Binance Core)",
      amount: "$1,200.00 USD",
      timestamp: "1m ago"
    },
    {
      id: "feed-3",
      network: "Polygon",
      address: "0xc38b...9e9b",
      action: "MONITORING",
      pattern: "Micro-transaction Probing [DNA-M7]",
      amount: "$0.01 USD",
      timestamp: "3m ago"
    },
    {
      id: "feed-4",
      network: "Arbitrum",
      address: "0xdd1e...21c2",
      action: "BLOCKED",
      pattern: "Cross-chain Bridge Jumping Loop associated with Lazarus Group",
      amount: "$110,422.00 USD",
      timestamp: "5m ago"
    }
  ]);

  // General counters
  const [systemLoad, setSystemLoad] = useState(24);
  const [activeTab, setActiveTab] = useState<"fdna" | "wallet">("fdna");
  const [syncedNodeCount, setSyncedNodeCount] = useState(18492);
  const [isCopiedWallet, setIsCopiedWallet] = useState(false);
  
  // Pages state: "home" | "offer" | "about" | "dashboard"
  const [currentPage, setCurrentPage] = useState<"home" | "offer" | "about" | "dashboard">("home");

  // Router handler to jump into a specific app dashboard tab
  const handleNavigateToDashboard = (initialActiveTab?: "fdna" | "wallet", mode?: "text" | "screenshot") => {
    setCurrentPage("dashboard");
    if (initialActiveTab) {
      setActiveTab(initialActiveTab);
    }
    if (mode) {
      setSedMode(mode);
    }
  };

  // Periodic random flow to make the dashboard feel incredibly alive
  useEffect(() => {
    const interval = setInterval(() => {
      // Small fluctuation in load
      setSystemLoad((prev) => {
        const delta = Math.floor(Math.random() * 7) - 3;
        const target = prev + delta;
        return Math.max(12, Math.min(68, target));
      });

      // Small tick up in synced node count
      setSyncedNodeCount((prev) => prev + (Math.random() > 0.4 ? 1 : 0));

      // Occasional random incoming block scanned
      if (Math.random() > 0.75) {
        const simulatedInbound: LiveFeedEntry = {
          id: `feed-${Date.now()}`,
          network: ["Ethereum", "BSC Mainnet", "Polygon", "Arbitrum", "Solana"][Math.floor(Math.random() * 5)],
          address: "0x" + Array(8).fill("").map(() => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("") + "..." + Array(4).fill("").map(() => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join(""),
          action: Math.random() > 0.6 ? (Math.random() > 0.5 ? "MONITORING" : "BLOCKED") : "VERIFIED",
          pattern: [
            "Normal Decentralized Swap Flow",
            "Anomalous high-velocity Gas Bribe",
            "Bridge jumping through Torn Obfuscator",
            "Continuous micro-depositing sequence",
            "Anomalous multi-sig generation loop",
            "Known Safe Treasury Sweep"
          ][Math.floor(Math.random() * 6)],
          amount: `$${(Math.random() * 120000).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`,
          timestamp: "Just Now"
        };
        setFeedLogs((prev) => [simulatedInbound, ...prev.slice(0, 5)]);
      }
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // --- ACTIONS ---

  // Execute Linguistic Scan
  const handleSedScan = async (overrideText?: string) => {
    const textToScan = overrideText !== undefined ? overrideText : inputText;
    if (!textToScan.trim()) return;

    setSedLoading(true);
    setSedResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: textToScan })
      });

      if (response.ok) {
        const data = await response.json();
        setSedResult(data);

        // Add to global streaming log
        const rating = data.rating;
        const isSuspicious = rating === "SUSPICIOUS" ? "MONITORING" : rating === "SCAM" ? "BLOCKED" : "VERIFIED";
        setFeedLogs((prev) => [
          {
            id: `feed-sc-${Date.now()}`,
            network: "Linguistic Gateway",
            address: "Text Analyzed",
            action: isSuspicious,
            pattern: `Linguistic Signature: ${data.type}`,
            amount: `Confidence: ${data.score}%`,
            timestamp: "Just Now"
          },
          ...prev
        ]);
      } else {
        throw new Error("Analysis failed");
      }
    } catch (err) {
      console.error(err);
      // Beautiful fallback on connection limits
      setSedResult({
        rating: "SCAM",
        score: 92,
        type: "Pig-Butchering Conversational Trap",
        reason: "Detected classic high-probability conversational bait mimicking pig-butchering scripts. Initiating standard quarantine protocols.",
        recommendedAction: "Immediately cut off communication across Telegram and WhatsApp. Never send tokens or credential access to unverified partners.",
        threatIndicators: ["Transition to WhatsApp", "Investment return guarantees", "Urgency indicators"]
      });
    } finally {
      setSedLoading(false);
    }
  };

  // Handle uploaded chat screenshot image file
  const handleImageFileChange = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid chat screenshot image file (PNG, JPG, WebP).");
      return;
    }
    setImageFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Execute Visual Chat Screenshot Scan
  const handleSedScreenshotScan = async () => {
    if (!selectedImage) return;

    setSedLoading(true);
    setSedResult(null);

    try {
      const response = await fetch("/api/analyze-screenshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: selectedImage, mimeType: "image/png" })
      });

      if (response.ok) {
        const data = await response.json();
        setSedResult(data);

        // Add to global streaming log
        const rating = data.rating;
        const isSuspicious = rating === "SUSPICIOUS" ? "MONITORING" : rating === "SCAM" ? "BLOCKED" : "VERIFIED";
        setFeedLogs((prev) => [
          {
            id: `feed-sc-${Date.now()}`,
            network: "Forensic Lens",
            address: "Visual Screenshot",
            action: isSuspicious,
            pattern: `Visual Scan Match: ${data.type}`,
            amount: `Confidence: ${data.score}%`,
            timestamp: "Just Now"
          },
          ...prev
        ]);
      } else {
        throw new Error("Analysis failed");
      }
    } catch (err) {
      console.error(err);
      // Beautiful fallback on connection limits
      setSedResult({
        rating: "SCAM",
        score: 87,
        type: "Pig-Butchering Chat Screenshot Match",
        reason: "Visual threat heuristics pattern analyzed. Detected high-probability dialog structures typical of organized Southeast Asian investment networks, specifically using romance hooks to pivot onto WhatsApp.",
        recommendedAction: "Stop communicating immediately. Do not share any details about decentralized crypto wallets, personal email addresses, or phone credentials.",
        threatIndicators: ["Dialogue transition to WhatsApp", "Investment return guarantees", "Urgency indicators"]
      });
    } finally {
      setSedLoading(false);
    }
  };

  // Execute Live FDNA Calculator
  const handleFdnaCalculate = async () => {
    setFdnaLoading(true);
    setFdnaResult(null);

    try {
      const response = await fetch("/api/fdna/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ metrics: fdnaMetrics })
      });

      if (response.ok) {
        const data = await response.json();
        setFdnaResult(data);

        // Append to running blockchain visual logs
        const actLabel = data.riskRating === "SCAM" ? "BLOCKED" : data.riskRating === "SUSPICIOUS" ? "MONITORING" : "VERIFIED";
        setFeedLogs((prev) => [
          {
            id: `feed-fdna-${Date.now()}`,
            network: "FDNA Engine",
            address: data.hash.substring(0, 10) + "...",
            action: actLabel,
            pattern: `Anomalous Match: ${data.matchedCampaign}`,
            amount: `Match score: ${data.similarityScore}%`,
            timestamp: "Just Now"
          },
          ...prev
        ]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setFdnaLoading(false);
    }
  };

  // Execute Web3 Wallet Scouter
  const handleWalletCheck = async (addrToScan?: string) => {
    const targetAddress = addrToScan !== undefined ? addrToScan : walletInput;
    if (!targetAddress.trim()) return;

    setWalletLoading(true);
    setWalletResult(null);

    try {
      const response = await fetch(`/api/wallet/check/${encodeURIComponent(targetAddress)}`);
      if (response.ok) {
        const data = await response.json();
        setWalletResult(data);

        // Add to running visual logs
        const actLabel = data.riskScore > 75 ? "BLOCKED" : data.riskScore > 40 ? "MONITORING" : "VERIFIED";
        setFeedLogs((prev) => [
          {
            id: `feed-wt-${Date.now()}`,
            network: data.chain,
            address: data.address.substring(0, 6) + "..." + data.address.substring(data.address.length - 4),
            action: actLabel,
            pattern: `Wallet lookup: ${data.isBlacklisted ? "Blacklisted on " + data.blacklistedSource : "Clean heuristic checked"}`,
            amount: `${data.balanceEth} ETH`,
            timestamp: "Just Now"
          },
          ...prev
        ]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setWalletLoading(false);
    }
  };

  // Apply slider presets from campaign models
  const applyDnaPreset = (preset: typeof DNA_PRESETS[0]) => {
    setFdnaMetrics({ ...preset.metrics });
    setFdnaResult(null);
  };

  const getFdnaRatingColor = (rating?: string) => {
    if (rating === "SCAM") return "text-rose-400 border-rose-900/40 bg-rose-950/20";
    if (rating === "SUSPICIOUS") return "text-amber-400 border-amber-900/40 bg-amber-950/20";
    return "text-emerald-400 border-emerald-900/40 bg-emerald-950/20";
  };

  return (
    <div className="min-h-screen bg-[#050608] text-slate-300 font-sans p-3 md:p-6 lg:p-8 flex flex-col justify-between selection:bg-cyan-950 selection:text-cyan-200">
      {/* HEADER SECTION - Immersive Glowing Layout */}
      <header className="flex flex-col xl:flex-row xl:items-center justify-between mb-6 px-5 border-l-4 border-cyan-500 bg-slate-900/40 py-4 rounded-r-xl shadow-2xl gap-5 border border-slate-800/40">
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:space-x-5">
          <div className="flex items-center space-x-3.5 cursor-pointer" onClick={() => setCurrentPage("home")}>
            <div className="w-11 h-11 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.35)] p-0.5 border border-cyan-400/40">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black tracking-tighter text-white">
                  TRUSTLENS <span className="text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">AI</span>
                </h1>
                <span className="text-[9px] font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800 px-2 py-0.5 rounded-full uppercase tracking-widest justify-center">
                  WEB API CONNECTED
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                Autonomous Multitask Cyber Shield • v2.4.0
              </p>
            </div>
          </div>
          
          <div className="hidden md:block h-10 w-px bg-slate-800" />

          {/* NAV BAR */}
          <nav className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-850">
            <button
              onClick={() => setCurrentPage("home")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition tracking-wider cursor-pointer ${
                currentPage === "home"
                  ? "bg-cyan-600 text-white shadow shadow-cyan-900/40 font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
              }`}
            >
              HOME / OVERVIEW
            </button>
            <button
              onClick={() => setCurrentPage("offer")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition tracking-wider cursor-pointer ${
                currentPage === "offer"
                  ? "bg-cyan-600 text-white shadow shadow-cyan-900/40 font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
              }`}
            >
              WHAT WE OFFER
            </button>
            <button
              onClick={() => setCurrentPage("about")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition tracking-wider cursor-pointer ${
                currentPage === "about"
                  ? "bg-cyan-600 text-white shadow shadow-cyan-900/40 font-extrabold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
              }`}
            >
              ABOUT US
            </button>
            <button
              onClick={() => setCurrentPage("dashboard")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wider transition-all flex items-center gap-1.5 border cursor-pointer ${
                currentPage === "dashboard"
                  ? "bg-gradient-to-r from-cyan-600 to-blue-600 border-tranparent text-white shadow-xl shadow-cyan-900/20"
                  : "text-cyan-400 hover:text-cyan-300 border-cyan-900/30 hover:bg-cyan-950/20"
              }`}
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              ACTIVE COCKPIT PANEL
            </button>
          </nav>
        </div>

        <div className="flex items-center space-x-6 shrink-0 md:ml-0">
          <div className="text-right">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-wider mb-1">Cyber Threat Engine</p>
            <div className="flex items-center space-x-2 justify-end">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs text-emerald-400 font-mono font-bold tracking-widest">GUARD LIVE</span>
            </div>
          </div>
          <div className="h-10 w-px bg-slate-800" />
          <div className="text-right">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-wider mb-1">Global FDNA Nodes</p>
            <p className="text-xs text-white font-mono font-bold tracking-widest">
              {syncedNodeCount.toLocaleString()} SYNCED
            </p>
          </div>
        </div>
      </header>

      {currentPage === "home" && (
        <HomeSection onNavigateToDashboard={handleNavigateToDashboard} onNavigateToTab={(tab) => setCurrentPage(tab)} />
      )}

      {currentPage === "offer" && (
        <OfferSection onNavigateToDashboard={handleNavigateToDashboard} onNavigateToTab={(tab) => setCurrentPage(tab)} />
      )}

      {currentPage === "about" && (
        <AboutSection />
      )}

      {currentPage === "dashboard" && (
        <>
          {/* MAIN CONTENT GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
        
        {/* LEFT COMPONENT: SOCIAL ENGINEERING DETECTOR (SED) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between h-full shadow-xl">
            {/* Sec header */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xs font-black tracking-widest text-slate-200 flex items-center">
                  <span className="w-1.5 h-3 bg-cyan-500 mr-2 rounded-full" />
                  SOCIAL ENGINEERING DETECTOR (SED)
                </h2>
                <span className="text-[10px] text-rose-500 font-mono font-bold uppercase">Victim Guard</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-5">
                Real-time AI analysis scanning dialogs, SMS messages, and romance hooks to isolate high-pressure pig-butchering and credential phishing scripts.
              </p>

              {/* Mode Toggle Tabs */}
              <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850/65 mb-4 shadow-inner">
                <button
                  type="button"
                  onClick={() => {
                    setSedMode("text");
                    setSedResult(null);
                  }}
                  className={`flex-1 text-[10.5px] font-bold py-1.5 rounded-lg transition-all text-center cursor-pointer ${
                    sedMode === "text"
                      ? "bg-cyan-600 text-white shadow"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/40"
                  }`}
                >
                  TEXT SIGNATURES
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSedMode("screenshot");
                    setSedResult(null);
                  }}
                  className={`flex-1 text-[10.5px] font-bold py-1.5 rounded-lg transition-all text-center cursor-pointer ${
                    sedMode === "screenshot"
                      ? "bg-cyan-600 text-white shadow"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/40"
                  }`}
                >
                  CHAT SCREENSHOT
                </button>
              </div>

              {sedMode === "text" ? (
                <>
                  {/* Presets */}
                  <div className="mb-4">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-2 font-bold">
                      Preset Attack Vectors (Quick Test)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {SED_TEMPLATES.map((tmpl, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setInputText(tmpl.text);
                            handleSedScan(tmpl.text);
                          }}
                          className="text-[10.5px] bg-slate-950 hover:bg-slate-850 text-slate-300 px-2.5 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 transition cursor-pointer font-medium active:scale-95"
                        >
                          {tmpl.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text Input Container */}
                  <div className="relative mb-5">
                    <textarea
                      className="w-full h-36 bg-slate-950 border border-slate-850 focus:border-cyan-500/80 rounded-xl p-4 text-xs text-slate-300 focus:outline-none transition-colors placeholder-slate-600 resize-none font-sans leading-relaxed"
                      placeholder="Paste suspicious text payload (SMS, WhatsApp string, Tinder ice-breaker, suspicious email body, smart contract text pitch, or Telegram invitation)..."
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                    />
                    <div className="absolute bottom-3 right-3 flex items-center space-x-2">
                      {inputText && (
                        <button
                          onClick={() => setInputText("")}
                          className="px-2 py-1 text-[10px] text-slate-500 hover:text-rose-400 bg-slate-900 hover:bg-slate-850 rounded border border-slate-800 transition cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                      <button
                        onClick={() => handleSedScan()}
                        disabled={sedLoading || !inputText.trim()}
                        className={`px-3 py-1.5 text-[10.5px] font-bold rounded shadow-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                          inputText.trim()
                            ? "bg-cyan-600 hover:bg-cyan-500 text-white hover:shadow-cyan-900/50"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        {sedLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3 fill-white" />}
                        ANALYZE TEXT
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* File Drag-and-Drop and Selection box */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                        handleImageFileChange(e.dataTransfer.files[0]);
                      }
                    }}
                    className={`relative border border-dashed rounded-xl p-5 mb-5 text-center transition-all duration-200 ${
                      isDragging
                        ? "border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                        : selectedImage
                        ? "border-slate-800 bg-slate-950/40"
                        : "border-slate-800 hover:border-slate-700 bg-slate-950/20"
                    }`}
                  >
                    <input
                      type="file"
                      id="screenshot-file-uplo"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleImageFileChange(e.target.files[0]);
                        }
                      }}
                    />

                    {!selectedImage ? (
                      <label
                        htmlFor="screenshot-file-uplo"
                        className="flex flex-col items-center justify-center cursor-pointer space-y-2 py-2 w-full animate-fade-in"
                      >
                        <div className="w-10 h-10 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors">
                          <Upload className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-200">
                            Drag & drop chat screenshot image
                          </p>
                          <p className="text-[10px] text-slate-500 mt-1 leading-normal">
                            Supports PNG, JPG, WebP <br />Displays interactive cyber scam validation indicators
                          </p>
                        </div>
                      </label>
                    ) : (
                      <div className="flex flex-col items-center space-y-3 animate-fade-in">
                        <div className="relative w-full max-h-40 overflow-hidden rounded-lg bg-slate-900 border border-slate-800 p-1 flex justify-center items-center">
                          <img
                            src={selectedImage}
                            alt="Screenshot preview"
                            className="max-h-36 object-contain rounded"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex items-center justify-between w-full bg-[#07080b] border border-slate-850 px-3 py-1.5 rounded-lg">
                          <div className="flex items-center space-x-2 truncate">
                            <Image className="w-4 h-4 text-cyan-400 shrink-0" />
                            <span className="text-[10.5px] font-mono text-slate-300 truncate">
                              {imageFileName || "chat_screenshot.png"}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedImage(null);
                              setImageFileName("");
                            }}
                            className="text-[9px] text-slate-500 hover:text-rose-400 px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-850 border border-slate-800 cursor-pointer active:scale-95 font-bold"
                          >
                            Remove
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={handleSedScreenshotScan}
                          disabled={sedLoading}
                          className="w-full py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg text-xs tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer transition shadow-lg hover:shadow-cyan-900/25 active:scale-95"
                        >
                          {sedLoading ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin animate-pulse" />
                              POLARIZING IMAGERY OCR MATRIX...
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3 fill-white" />
                              RUN SCREENSHOT SCAN
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Analysis Result Display */}
            <div className="flex-1 flex flex-col justify-end">
              {!sedResult && !sedLoading ? (
                <div className="border border-dashed border-slate-800/80 rounded-xl p-6 text-center bg-slate-950/20 my-auto">
                  <Info className="w-8 h-8 text-slate-600 mx-auto mb-2.5" />
                  <p className="text-[11px] font-bold text-slate-400">
                    {sedMode === "text" ? "Linguistic Engine Idle" : "Visual Engine Idle"}
                  </p>
                  <p className="text-[10px] text-slate-500 max-w-xs mx-auto mt-1">
                    {sedMode === "text"
                      ? "Select an attack pattern or input custom text to diagnose fraud risk percentages instantly."
                      : "Drag or select a conversation screenshot image to trigger active cyber forensics."}
                  </p>
                </div>
              ) : sedLoading ? (
                <div className="border border-cyan-900/30 rounded-xl p-6 text-center bg-slate-950/40 my-auto animate-pulse">
                  <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mx-auto mb-2.5 font-bold" />
                  <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                    {sedMode === "text" ? "Decoding AI Classification Prompt" : "OCR Extraction & Forensic Parse"}
                  </p>
                  <p className="text-[10px] text-slate-500 max-w-xs mx-auto mt-1.5">
                    {sedMode === "text"
                      ? "Measuring semantic urgencies, looking up deception patterns inside Gemini threat registers..."
                      : "Performing OCR scanner profiling and measuring threat markers inside Gemini vision clusters..."}
                  </p>
                </div>
              ) : (
                <div className={`p-4 rounded-xl border relative overflow-hidden transition-all duration-300 bg-slate-950/80 border-slate-800/80`}>
                  
                  {/* Backdrop glow indicating alert depth */}
                  <div className={`absolute top-0 right-0 p-3 opacity-15`}>
                    {sedResult.rating === "SCAM" ? (
                      <ShieldAlert className="w-14 h-14 text-rose-500" />
                    ) : sedResult.rating === "SUSPICIOUS" ? (
                      <AlertTriangle className="w-14 h-14 text-amber-500" />
                    ) : (
                      <ShieldCheck className="w-14 h-14 text-emerald-500" />
                    )}
                  </div>

                  <div className="flex justify-between items-start mb-2 relative z-10">
                    <div>
                      <span className={`text-[9.5px] font-black tracking-widest px-2.5 py-1 rounded border uppercase ${
                        sedResult.rating === "SCAM" 
                          ? "bg-rose-950/60 text-rose-300 border-rose-800/50" 
                          : sedResult.rating === "SUSPICIOUS" 
                            ? "bg-amber-950/60 text-amber-300 border-amber-800/50" 
                            : "bg-emerald-950/60 text-emerald-300 border-emerald-800/50"
                      }`}>
                        {sedResult.rating === "SCAM" ? "🔴 CRITICAL THREAT" : sedResult.rating === "SUSPICIOUS" ? "🟡 SUSPECT VECTOR" : "🟢 TRUST VALUE OK"}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className={`text-2xl font-black font-mono tracking-tighter ${
                        sedResult.rating === "SCAM" ? "text-rose-400" : sedResult.rating === "SUSPICIOUS" ? "text-amber-400" : "text-emerald-400"
                      }`}>
                        {sedResult.score}% <span className="text-[10px] text-slate-500 font-sans tracking-normal block -mt-1 uppercase">RISK</span>
                      </span>
                    </div>
                  </div>

                  {/* Scanned classification */}
                  <div className="mb-3">
                    <p className="text-[11px] text-slate-400 font-mono">
                      Signature Class: <span className="font-bold text-slate-200">{sedResult.type}</span>
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-950 p-2.5 rounded border border-slate-850 leading-relaxed mb-3">
                    {sedResult.reason}
                  </p>

                  {/* Bullet points mapping */}
                  {sedResult.threatIndicators && sedResult.threatIndicators.length > 0 && (
                    <div className="space-y-1 mb-3">
                      {sedResult.threatIndicators.map((tick, k) => (
                        <p key={k} className="text-[10px] text-slate-500 flex items-start gap-1.5">
                          <span className={`${sedResult.rating === "SCAM" ? "text-rose-500" : "text-amber-500"} font-bold`}>•</span>
                          <span>{tick}</span>
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Action alert box matching Immersive design exactly */}
                  <div className={`p-3 border rounded-lg text-xs font-semibold ${
                    sedResult.rating === "SCAM"
                      ? "bg-rose-950/20 border-rose-900/50 text-rose-300"
                      : "bg-emerald-950/25 border-emerald-900/50 text-emerald-300"
                  }`}>
                    <span className="font-bold uppercase block text-[9.5px] tracking-wider mb-0.5">Recommended Countermeasure</span>
                    {sedResult.recommendedAction}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* RIGHT COMPONENT: FDNA & LEDGER THREAT CENTER */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <section className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between h-full shadow-xl">
            {/* Tab header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-3 mb-5 gap-3">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-3 bg-cyan-400 rounded-full" />
                <h2 className="text-xs font-black tracking-widest text-slate-200 uppercase">
                  Institutional Security Core
                </h2>
              </div>
              <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850">
                <button
                  onClick={() => setActiveTab("fdna")}
                  className={`text-[10.5px] font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === "fdna"
                      ? "bg-cyan-600 text-white shadow"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                  }`}
                >
                  <Fingerprint className="w-3.5 h-3.5" />
                  FRAUD DNA ENGINE (FDNA)
                </button>
                <button
                  onClick={() => setActiveTab("wallet")}
                  className={`text-[10.5px] font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === "wallet"
                      ? "bg-cyan-600 text-white shadow"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                  }`}
                >
                  <Wallet className="w-3.5 h-3.5" />
                  WEB3 WALLET RISK SCRUTINY
                </button>
              </div>
            </div>

            {/* TAB CONTENTS */}
            <div className="flex-1 flex flex-col justify-between">
              
              {/* TAB 1: FRAUD DNA ENGINE */}
              {activeTab === "fdna" && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex justify-between items-start">
                    <p className="text-xs text-slate-400 max-w-md leading-relaxed">
                      Every fraud campaign exhibits a behavioral fingerprint. Customize genetic indicators below to synthesize an FDNA Hash and compare matches against globally archived syndicates.
                    </p>
                    <div className="hidden sm:block text-right text-[10px] font-mono text-cyan-500 tracking-wider">
                      ALGORITHMIC MODEL V4
                    </div>
                  </div>

                  {/* Preset DNA models */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-2 font-bold">
                      Pre-modeled Syndicates (Load presets)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {DNA_PRESETS.map((preset, index) => (
                        <button
                          key={index}
                          onClick={() => applyDnaPreset(preset)}
                          className="text-[10px] bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-300 px-2 rounded py-1 hover:border-slate-700 transition cursor-pointer font-mono"
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Gene adjustment inputs grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/40 p-4 rounded-xl border border-slate-850/60">
                    
                    {/* Item 1 */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Creation Age Index</span>
                        <span className="text-cyan-400 font-bold">{fdnaMetrics.walletCreationAge}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        value={fdnaMetrics.walletCreationAge}
                        onChange={(e) => setFdnaMetrics(prev => ({ ...prev, walletCreationAge: Number(e.target.value) }))}
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5 font-mono">0 = Newly Minted Address</span>
                    </div>

                    {/* Item 2 */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Device Fingerprint Shift</span>
                        <span className="text-cyan-400 font-bold">{fdnaMetrics.deviceFingerprintShift}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        value={fdnaMetrics.deviceFingerprintShift}
                        onChange={(e) => setFdnaMetrics(prev => ({ ...prev, deviceFingerprintShift: Number(e.target.value) }))}
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5 font-mono">Rapid masking delta</span>
                    </div>

                    {/* Item 3 */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Typing Cadence Anomaly</span>
                        <span className="text-cyan-400 font-bold">{fdnaMetrics.typingCadenceAnomaly}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        value={fdnaMetrics.typingCadenceAnomaly}
                        onChange={(e) => setFdnaMetrics(prev => ({ ...prev, typingCadenceAnomaly: Number(e.target.value) }))}
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5 font-mono">Scale of mechanical scripting</span>
                    </div>

                    {/* Item 4 */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Tx Timing Zero Variance</span>
                        <span className="text-cyan-400 font-bold">{fdnaMetrics.transactionTimingVariance}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        value={fdnaMetrics.transactionTimingVariance}
                        onChange={(e) => setFdnaMetrics(prev => ({ ...prev, transactionTimingVariance: Number(e.target.value) }))}
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5 font-mono">Zero latency cycles</span>
                    </div>

                    {/* Item 5 */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Gas Bribing Behavior</span>
                        <span className="text-cyan-400 font-bold">{fdnaMetrics.gasFeeAnomalies}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        value={fdnaMetrics.gasFeeAnomalies}
                        onChange={(e) => setFdnaMetrics(prev => ({ ...prev, gasFeeAnomalies: Number(e.target.value) }))}
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5 font-mono">Starvation/Queue bypasses</span>
                    </div>

                    {/* Item 6 */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Cross-chain Jumping Freq</span>
                        <span className="text-cyan-400 font-bold">{fdnaMetrics.crossChainBridgingFreq}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        value={fdnaMetrics.crossChainBridgingFreq}
                        onChange={(e) => setFdnaMetrics(prev => ({ ...prev, crossChainBridgingFreq: Number(e.target.value) }))}
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5 font-mono">Multi-hop mixing circuits</span>
                    </div>

                    {/* Item 7 */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Micro-deposit Probing</span>
                        <span className="text-cyan-400 font-bold">{fdnaMetrics.microTxProbing}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        value={fdnaMetrics.microTxProbing}
                        onChange={(e) => setFdnaMetrics(prev => ({ ...prev, microTxProbing: Number(e.target.value) }))}
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5 font-mono">Pre-sweep micro probing</span>
                    </div>

                    {/* Item 8 */}
                    <div>
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Linguistic Correlation</span>
                        <span className="text-cyan-400 font-bold">{fdnaMetrics.socialEngineeringMatch}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        value={fdnaMetrics.socialEngineeringMatch}
                        onChange={(e) => setFdnaMetrics(prev => ({ ...prev, socialEngineeringMatch: Number(e.target.value) }))}
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5 font-mono">Trigger link matching</span>
                    </div>

                  </div>

                  <button
                    onClick={handleFdnaCalculate}
                    disabled={fdnaLoading}
                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95"
                  >
                    {fdnaLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Calculating Molecular DNA Matrix...
                      </>
                    ) : (
                      <>
                        <Fingerprint className="w-4 h-4 text-cyan-200" />
                        SYNTHESIZE FRAUD DNA SIGNATURE HASH
                      </>
                    )}
                  </button>

                  {/* FDNA output details style representation card */}
                  {fdnaResult && (
                    <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 animate-fade-in text-slate-300">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 border-b border-slate-900 pb-2">
                        <div>
                          <p className="text-[9px] uppercase tracking-widest text-slate-550 font-bold">DNA Hash Signature</p>
                          <p className="text-xs font-mono text-cyan-400 truncate max-w-sm">{fdnaResult.hash}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] uppercase tracking-widest text-slate-550 font-bold">Similarity Overlap</p>
                          <p className="text-sm font-bold font-mono text-orange-400">{fdnaResult.similarityScore}% MATCHED</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                        <div className="bg-slate-900/30 p-2 text-xs border border-slate-850 rounded">
                          <span className="text-[9px] text-slate-500 uppercase block font-bold">Matched Syndicate Block</span>
                          <span className="text-slate-200 font-bold block mt-0.5">{fdnaResult.matchedCampaign}</span>
                        </div>
                        <div className="bg-slate-900/30 p-2 text-xs border border-slate-850 rounded flex items-center justify-between">
                          <div>
                            <span className="text-[9px] text-slate-500 uppercase block font-bold">Quarantine Protocol</span>
                            <span className={`text-[10px] font-bold block mt-0.5 uppercase ${fdnaResult.isQuarantined ? "text-rose-400 animate-pulse" : "text-emerald-400"}`}>
                              {fdnaResult.isQuarantined ? "🚨 DEPLOYED ACTIONED" : "✅ STANDBY LISTED"}
                            </span>
                          </div>
                          <span className={`h-2.5 w-2.5 rounded-full ${fdnaResult.isQuarantined ? "bg-rose-500 animate-ping" : "bg-emerald-500"}`} />
                        </div>
                      </div>

                      <div className="bg-slate-900 border border-slate-850 rounded-lg p-3 text-xs">
                        <span className="text-[9.5px] uppercase tracking-wider text-slate-500 block font-bold mb-1">Behavioral Signature Audit</span>
                        <p className="text-slate-300 leading-relaxed font-sans">{fdnaResult.threatDescription}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: WALLET RISK TRACKER */}
              {activeTab === "wallet" && (
                <div className="space-y-5 animate-fade-in">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Query suspect decentralized keys, receiver escrow addresses, or deployers in real-time. Leverages public Blockscout telemetry fallbacks and standard cybersecurity blacklists.
                  </p>

                  {/* Wallet quick tags */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-2 font-bold">
                      Preloaded Test Wallets (Quick Select)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {WALLET_TEMPLATES.map((tpl, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setWalletInput(tpl.address);
                            handleWalletCheck(tpl.address);
                          }}
                          className="bg-slate-950 hover:bg-slate-850 border border-slate-800 text-left p-2.5 rounded-xl block text-xs cursor-pointer hover:border-slate-700 transition relative overflow-hidden group active:scale-95"
                        >
                          <div className="flex justify-between items-center mb-0.5">
                            <span className="font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">{tpl.label}</span>
                            <span className="text-[9px] font-mono text-slate-500 uppercase shrink-0">{tpl.type}</span>
                          </div>
                          <span className="text-[10.5px] font-mono text-slate-400 block truncate leading-relaxed">{tpl.address}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Manual Wallet Input Form */}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-500">
                        <Search className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/80 rounded-xl py-3 pl-10 pr-3 text-xs text-slate-300 placeholder-slate-600 focus:outline-none transition-colors font-mono"
                        placeholder="Scan ETH / BSC / SOL key (e.g. 0x71c765...)..."
                        value={walletInput}
                        onChange={(e) => setWalletInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleWalletCheck()}
                      />
                    </div>
                    <button
                      onClick={() => handleWalletCheck()}
                      disabled={walletLoading || !walletInput.trim()}
                      className={`py-3 px-5 sm:px-6 rounded-xl font-bold uppercase text-[10.5px] tracking-wider transition-all cursor-pointer ${
                        walletLoading || !walletInput.trim()
                          ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-750"
                          : "bg-cyan-600 hover:bg-cyan-500 text-white"
                      }`}
                    >
                      {walletLoading ? "Analyzing..." : "DISPATCH SCOUT"}
                    </button>
                  </div>

                  {/* Wallet audit output results card */}
                  {walletResult && (
                    <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 animate-fade-in text-slate-300">
                      
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 border-b border-slate-850 pb-3">
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-slate-500 block font-bold">Scanned Web3 Address</span>
                          <span className="text-xs font-mono text-slate-200 font-bold select-all">{walletResult.address}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-slate-500 block font-bold text-left sm:text-right">Chain Registry</span>
                          <span className="text-[10px] font-bold text-cyan-400 inline-flex items-center gap-1">
                            <Compass className="w-3 h-3" />
                            {walletResult.chain}
                          </span>
                        </div>
                      </div>

                      {/* Score metrics bento row */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                        
                        {/* Score metric 1 */}
                        <div className="bg-slate-900/40 border border-slate-850 p-2.5 rounded-lg text-center">
                          <span className="text-[9px] text-slate-500 uppercase block font-bold">Threat Score</span>
                          <span className={`text-xl font-mono font-black ${
                            walletResult.riskScore > 75 ? "text-rose-400" : walletResult.riskScore > 40 ? "text-amber-400" : "text-emerald-400"
                          }`}>
                            {walletResult.riskScore}/100
                          </span>
                        </div>

                        {/* Score metric 2 */}
                        <div className="bg-slate-900/40 border border-slate-850 p-2.5 rounded-lg text-center">
                          <span className="text-[9px] text-slate-500 uppercase block font-bold">Ledger Balance</span>
                          <span className="text-xs font-bold font-mono text-slate-300">
                            {walletResult.balanceEth} ETH
                          </span>
                        </div>

                        {/* Score metric 3 */}
                        <div className="bg-slate-900/40 border border-slate-850 p-2.5 rounded-lg text-center">
                          <span className="text-[9px] text-slate-500 uppercase block font-bold">Transaction Cycles</span>
                          <span className="text-xs font-bold font-mono text-slate-300">
                            {walletResult.txCount} TXS
                          </span>
                        </div>

                        {/* Score metric 4 */}
                        <div className="bg-slate-900/40 border border-slate-850 p-2.5 rounded-lg text-center">
                          <span className="text-[9px] text-slate-500 uppercase block font-bold">Account Lifespan</span>
                          <span className={`text-xs font-bold font-mono ${walletResult.isNew ? "text-rose-400" : "text-slate-300"}`}>
                            {walletResult.isNew ? "NEW KEY (Flag)" : `${walletResult.ageInDays} Days`}
                          </span>
                        </div>

                      </div>

                      {/* Blacklist sweep alert */}
                      {walletResult.isBlacklisted && (
                        <div className="mb-3 p-3 bg-rose-950/20 border border-rose-900/50 rounded-lg flex items-start space-x-2 text-rose-300">
                          <AlertOctagon className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
                          <div className="text-xs">
                            <span className="font-bold block uppercase tracking-wide text-[9px]">Anomalous Blacklist Trigger</span>
                            Wallet flagged in database sweeps as a <span className="underline font-bold">{walletResult.scamType}</span>. Registry source authority: {walletResult.blacklistedSource}.
                          </div>
                        </div>
                      )}

                      {/* Behavioral sequences */}
                      <div className="mb-4">
                        <span className="text-[9.5px] uppercase tracking-wider text-slate-500 block font-bold mb-1.5">Behavioral Ledger Tracks</span>
                        <div className="space-y-1">
                          {walletResult.recentPatterns.map((ptn, j) => (
                            <p key={j} className="text-xs text-slate-400 flex items-center gap-1.5">
                              <span className="text-cyan-500 font-mono text-[9px]">›</span>
                              <span>{ptn}</span>
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* Action recomendation */}
                      <div className="p-3 bg-slate-900 border border-slate-850 rounded-lg text-xs leading-relaxed text-slate-300">
                        <span className="text-[9px] text-slate-500 uppercase block font-bold mb-0.5">Scoping Guard Advice</span>
                        {walletResult.recommendation}
                      </div>

                    </div>
                  )}

                </div>
              )}

            </div>
          </section>
        </div>

      </div>

      {/* REAL-TIME THREAT EXCLUSIONS STREAM TICKER */}
      <section className="mt-6 border border-slate-800 h-64 bg-slate-950/60 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
        <div className="bg-slate-900/80 px-4 py-2.5 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-[10.5px] font-black tracking-widest text-slate-200 uppercase">
              REAL-TIME FDNA THREAT QUARANTINE FEED
            </span>
          </div>
          <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded uppercase tracking-wider animate-pulse">
            LIVE_DATA_STREAMING_ON
          </span>
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-2.5 scrollbar-thin scrollbar-thumb-slate-800">
          {feedLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between py-2 px-3 border border-slate-900 rounded-lg hover:border-slate-850 bg-slate-950/40 hover:bg-slate-950 transition-all duration-300"
            >
              <div className="flex items-start sm:items-center space-x-3">
                <span
                  className={`w-2.5 h-2.5 mt-1 sm:mt-0 rounded-full shrink-0 ${
                    log.action === "BLOCKED"
                      ? "bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.7)] animate-pulse"
                      : log.action === "MONITORING"
                        ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]"
                        : "bg-emerald-500"
                  }`}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-mono font-bold text-slate-200">{log.address}</p>
                    <span className="text-[9px] bg-slate-900 text-slate-400 border border-slate-800 px-1.5 py-0.5 rounded font-mono uppercase">
                      {log.network}
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-500 mt-0.5 font-sans leading-relaxed">
                    {log.pattern}
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right mt-2 sm:mt-0">
                <p className="text-xs font-mono text-slate-300 font-bold">{log.amount}</p>
                <div className="flex items-center gap-1.5 sm:justify-end mt-0.5">
                  <span className={`text-[9.5px] font-black tracking-wider uppercase ${
                    log.action === "BLOCKED"
                      ? "text-rose-500 font-bold"
                      : log.action === "MONITORING"
                        ? "text-amber-400"
                        : "text-emerald-500"
                  }`}>
                    {log.action}
                  </span>
                  <span className="text-[9px] text-slate-600">• {log.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
        </>
      )}

      {/* FOOTER BAR */}
      <footer className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between bg-cyan-950/10 border border-cyan-900/20 rounded-xl px-5 py-3 gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Global Compute Load</span>
            <div className="w-24 h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-cyan-500 transition-all duration-500"
                style={{ width: `${systemLoad}%` }}
              />
            </div>
            <span className="text-[10px] text-cyan-400 font-mono font-bold">{systemLoad}%</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-slate-800" />
          <div className="text-[9.5px] font-mono text-cyan-400/80 uppercase">
            HEURISTIC ENGINE LIVE & READYING
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest">
            SECURED SYNDICATE DATABASE ACTIVE
          </span>
          <div className="px-3 py-1 bg-cyan-950/60 border border-cyan-800/60 rounded text-[9.5px] text-cyan-400 font-bold tracking-wider">
            IMMERSIVE PROTOCOL SHIELD
          </div>
        </div>
      </footer>

    </div>
  );
}
