// Series metadata, publishing order and dates for the carousel calendar.

const fs = require("fs");
const path = require("path");

const SERIES = {
  ai: {
    label: "Platform AI Transformation Playbook",
    short: "AI TRANSFORMATION PLAYBOOK",
    accent: "#7c9cff",
    saveFor: "AI architecture review",
    hashtags: ["#AgenticAI", "#PlatformEngineering", "#DevSecOps", "#AIArchitecture", "#MLOps"],
  },
  fde: {
    label: "FDE Field Notes",
    short: "FDE FIELD NOTES",
    accent: "#f5a860",
    saveFor: "customer discovery call",
    hashtags: ["#ForwardDeployedEngineer", "#SolutionsEngineering", "#MLOps", "#PlatformEngineering", "#InterviewPrep"],
  },
  k8s: {
    label: "Kubernetes in Production",
    short: "KUBERNETES IN PRODUCTION",
    accent: "#4cc3f5",
    saveFor: "cluster review",
    hashtags: ["#Kubernetes", "#PlatformEngineering", "#DevOps", "#CloudNative", "#SRE"],
  },
  devsecops: {
    label: "DevSecOps & Platform",
    short: "DEVSECOPS & PLATFORM",
    accent: "#4fd18b",
    saveFor: "pipeline review",
    hashtags: ["#DevSecOps", "#PlatformEngineering", "#GitOps", "#Terraform", "#SRE"],
  },
  mlops: {
    label: "MLOps in Production",
    short: "MLOPS IN PRODUCTION",
    accent: "#b294ff",
    saveFor: "model launch review",
    hashtags: ["#MLOps", "#MachineLearning", "#Kubernetes", "#AIEngineering", "#DataScience"],
  },
  python: {
    label: "Python for Platform Engineers",
    short: "PYTHON FOR PLATFORM ENGINEERS",
    accent: "#f2cf5b",
    saveFor: "automation sprint",
    hashtags: ["#Python", "#DevOps", "#Automation", "#PlatformEngineering", "#SRE"],
  },
  projects: {
    label: "Lab Notes",
    short: "LAB NOTES",
    accent: "#ff8a7a",
    saveFor: "portfolio review",
    hashtags: ["#PlatformEngineering", "#Portfolio", "#DevOps", "#MLOps", "#OpenSource"],
  },
  cloud: {
    label: "Multi-Cloud FDE Stack",
    short: "MULTI-CLOUD FDE STACK",
    accent: "#3dd6c6",
    saveFor: "cloud architecture review",
    hashtags: ["#AWS", "#GCP", "#Azure", "#ForwardDeployedEngineer", "#CloudArchitecture"],
  },
  scenarios: {
    label: "FDE Scenario Drills",
    short: "FDE SCENARIO DRILLS",
    accent: "#ff7eb6",
    saveFor: "incident review",
    hashtags: ["#ForwardDeployedEngineer", "#SRE", "#IncidentResponse", "#AIEngineering", "#InterviewPrep"],
  },
  interview: {
    label: "FDE Interview Prep",
    short: "FDE INTERVIEW PREP",
    accent: "#a3e05f",
    saveFor: "interview prep",
    hashtags: ["#ForwardDeployedEngineer", "#InterviewPrep", "#AIEngineering", "#SystemDesign", "#CareerGrowth"],
  },
};

// Each phase is spread evenly on its own and starts after the previous one ends,
// so adding a phase never moves dates that are already scheduled.
const PHASES = [
  ["ai", "fde", "k8s", "devsecops", "mlops", "python", "projects"],
  ["cloud", "scenarios", "interview"],
];
const START_DATE = "2026-10-08";
const PUBLISH_WEEKDAYS = [2, 4]; // Tuesday, Thursday
const SLOT = "02:00";

function loadSeries() {
  return Object.fromEntries(PHASES.flat().map((key) => [key, require(`./content/${key}.js`)]));
}

function addDays(dateString, days) {
  const d = new Date(`${dateString}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function publishDates(count) {
  const dates = [];
  let cursor = START_DATE;
  while (dates.length < count) {
    if (PUBLISH_WEEKDAYS.includes(new Date(`${cursor}T12:00:00Z`).getUTCDay())) dates.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return dates;
}

// Spread each series evenly across the calendar instead of running them back to back.
function buildPlan() {
  const bySeries = loadSeries();
  const slots = [];
  for (const order of PHASES) {
    const phase = [];
    for (const key of order) {
      bySeries[key].forEach((carousel, i) => {
        phase.push({ key, i, position: (i + 0.5) / bySeries[key].length, rank: order.indexOf(key) });
      });
    }
    phase.sort((a, b) => a.position - b.position || a.rank - b.rank);
    slots.push(...phase);
  }

  const dates = publishDates(slots.length);
  const plan = slots.map((slot, n) => {
    const carousel = bySeries[slot.key][slot.i];
    const issue = String(slot.i + 1).padStart(2, "0");
    return {
      ...carousel,
      seriesKey: slot.key,
      series: SERIES[slot.key],
      issue,
      total: bySeries[slot.key].length,
      date: dates[n],
      id: `${dates[n]}-carousel-${slot.key}-${issue}`,
      fileStem: `${dates[n]}-${slot.key}-${issue}-${carousel.slug}`,
    };
  });

  // Existing IDs and asset filenames are stable; the active calendar owns rescheduled dates.
  const calendarFile = path.join(__dirname, "..", "content-calendar.json");
  const scheduled = new Map(fs.existsSync(calendarFile)
    ? JSON.parse(fs.readFileSync(calendarFile, "utf8")).items.map((item) => [item.id, item])
    : []);
  for (const item of plan) {
    if (scheduled.has(item.id)) item.date = scheduled.get(item.id).date;
  }

  for (const item of plan) {
    const next = plan.filter((p) => p.seriesKey === item.seriesKey && p.date > item.date)
      .sort((a, b) => a.date.localeCompare(b.date))[0];
    item.next = next ? { date: next.date, title: next.title } : null;
    item.nextLabel = next ? `Next in the series: #${next.issue} ${next.title.replace(/\.$/, "")}` : `Series complete \u2014 save it for your next review`;
  }
  // Filter after assigning dates so removing published issues never shifts future slots.
  const state = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "publish-state.json"), "utf8"));
  const published = new Set(state.published.map((entry) => entry.id));
  return plan.filter((item) => !published.has(item.id));
}

module.exports = { SERIES, SLOT, buildPlan };
