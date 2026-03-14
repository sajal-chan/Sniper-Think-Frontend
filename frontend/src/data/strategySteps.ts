import { StrategyStep } from '../types';

export const strategySteps: StrategyStep[] = [
  {
    id: 1,
    stepNumber: "01",
    title: "Connect & Analyze",
    tag: "ANALYZE",
    description: "Unify your scattered data and see the full picture — KPIs, lead flows, and blind spots — in one command centre.",
    icon: "📡",
    accentColor: "#00C9A7",
    animationType: "slideLeft",
    detail: "SniperThink's Input Layer connects to your existing tools — Tally, Excel, CRMs — and surfaces real-time KPI dashboards. No more hunting across 10 platforms. You get a 360° view of revenue, churn, pipeline, and operational health before your competitors even open their spreadsheets."
  },
  {
    id: 2,
    stepNumber: "02",
    title: "Detect & Alert",
    tag: "INTELLIGENCE",
    description: "Stop reacting to problems after the damage is done. Our Smart Alert System flags anomalies and opportunities the moment they emerge.",
    icon: "🎯",
    accentColor: "#3B82F6",
    animationType: "slideRight",
    detail: "The Alert Layer monitors your KPIs continuously and triggers notifications when metrics deviate from targets. Whether it's a drop in conversion rate or a spike in lead quality, you know first — and you act fast. Every alert comes with context and a recommended action, not just a number."
  },
  {
    id: 3,
    stepNumber: "03",
    title: "Predict & Project",
    tag: "INTELLIGENCE",
    description: "Move from historical reporting to forward-looking intelligence. See where your business is heading before it gets there.",
    icon: "🔮",
    accentColor: "#8B5CF6",
    animationType: "zoomIn",
    detail: "SniperThink's Prediction and Projection Layers transform your historical data into predictive KPIs and growth forecasts. You no longer react to last month's numbers — you plan for next quarter's reality. Auto-generated reports condense weeks of analysis into actionable briefs your team can execute on immediately."
  },
  {
    id: 4,
    stepNumber: "04",
    title: "Qualify & Automate",
    tag: "AUTOMATE",
    description: "Let AI agents handle first-touch qualification 24/7 — so your team only talks to leads that are ready to buy.",
    icon: "🤖",
    accentColor: "#F59E0B",
    animationType: "flipIn",
    detail: "SniperThink AI Agents are trained on your business context. They qualify leads by urgency and intent, segment them instantly, and route the hottest opportunities to your sales team. No more cold callbacks or missed follow-ups. Response time drops from hours to seconds — and your conversion rate follows."
  },
  {
    id: 5,
    stepNumber: "05",
    title: "Accelerate & Scale",
    tag: "ACCELERATE",
    description: "With clarity locked in and automation running, your team focuses only where it counts — and scales without adding headcount.",
    icon: "⚡",
    accentColor: "#00C9A7",
    animationType: "rotateIn",
    detail: "The full SniperThink stack — intelligence, alerts, predictions, and agents — compounds into a growth operating system. Teams that previously needed 3 analysts and a full SDR bench now operate leaner, faster, and with more confidence. This isn't just efficiency. It's a structural edge over competitors still running on gut feel."
  }
];
