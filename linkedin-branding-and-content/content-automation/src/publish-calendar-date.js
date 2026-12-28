const fs = require("fs");
const path = require("path");
const { publishPost } = require("./linkedin");
const { root } = require("./config");
const { loadState, markPublished } = require("./calendar");
const { createImage } = require("./image");

const calendarPath = path.join(root, "content-calendar.json");

function dateInTimezone(timezone = "Asia/Kolkata") {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function loadCalendar() {
  if (!fs.existsSync(calendarPath)) {
    throw new Error(`Missing calendar: ${calendarPath}`);
  }
  return JSON.parse(fs.readFileSync(calendarPath, "utf8"));
}

function weekdayForLocalDate(dateString, timezone = "Asia/Kolkata") {
  const noonUtc = new Date(`${dateString}T12:00:00.000Z`);
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "short"
  }).format(noonUtc);

  return {
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
    Sun: 0
  }[weekday];
}

function slotForWeeklyRotation(dateString, timezone = "Asia/Kolkata") {
  const weekday = weekdayForLocalDate(dateString, timezone);
  const slotsByWeekday = {
    1: "02:00",
    2: "02:00",
    3: "02:00",
    4: "02:00",
    5: "02:00",
    6: "02:00",
    0: "02:00"
  };

  return slotsByWeekday[weekday] || "";
}

function resolveImagePath(item) {
  if (item.textOnly) return "";
  const draftStem = item.draftPath
    ? path.basename(item.draftPath, path.extname(item.draftPath))
    : item.id;
  const doodleSlug = `${draftStem}-doodle`;
  const doodlePath = path.join(root, "assets", `${doodleSlug}.png`);
  if (fs.existsSync(doodlePath)) return doodlePath;

  if (item.diagram) {
    return createImage({
      pillar: item.pillar,
      topic: item.baseTopic || item.topic,
      footer: item.footer,
      caption: item.caption,
      diagram: item.diagram
    }, doodleSlug).pngPath;
  }

  // Calendar entries created before the doodle renderer point at generic
  // fallback PNGs. Generate a topic-aware diagram on first publication.
  if (item.topic || item.baseTopic) {
    return createImage({
      pillar: item.pillar,
      topic: item.baseTopic || item.topic,
      imageTitle: item.pillar,
      imageSubtitle: item.topic
    }, doodleSlug).pngPath;
  }

  if (item.imagePath) {
    const configuredPath = path.join(root, item.imagePath);
    if (fs.existsSync(configuredPath)) return configuredPath;
  }

  if (!item.draftPath) return "";
  return "";
}

async function main() {
  const rawArgs = process.argv.slice(2);
  const args = new Set(rawArgs);
  const positional = rawArgs.filter((arg) => !arg.startsWith("--"));
  const dryRun = args.has("--dry-run") || String(process.env.DRY_RUN || "").toLowerCase() === "true";
  const dateArg = positional[0] || process.env.PUBLISH_DATE || dateInTimezone(process.env.TIMEZONE);
  const configuredSlot = positional[1] || process.env.PUBLISH_SLOT || "";
  // Select the configured daily slot by default. Every due item in that slot
  // is processed, including a daily quiz and a regular post on the same date.
  // PUBLISH_MODE=all-slots explicitly selects all slots for the date.
  const slotArg = configuredSlot || (
    process.env.PUBLISH_MODE === "all-slots"
      ? ""
      : slotForWeeklyRotation(dateArg, process.env.TIMEZONE)
  );
  const calendar = loadCalendar();
  const state = loadState();
  const publishedIds = new Set(state.published.map((entry) => entry.id));
  const items = calendar.items
    .filter((entry) => entry.date === dateArg && !publishedIds.has(entry.id))
    .filter((entry) => !slotArg || entry.slot === slotArg)
    .sort((a, b) => (a.slot || "").localeCompare(b.slot || "") || a.id.localeCompare(b.id));

  if (items.length === 0) {
    const slotMessage = slotArg ? ` at slot ${slotArg}` : "";
    console.log(`No scheduled LinkedIn item for ${dateArg}${slotMessage}. Nothing to publish.`);
    return;
  }

  for (const item of items) {
    if (dryRun) {
      const attachment = item.documentPath ? ` [document ${item.documentPath}]` : "";
      console.log(`[dry-run] Would publish ${item.id} for ${dateArg}${item.slot ? ` at ${item.slot}` : ""}: ${item.topic}${attachment}`);
      continue;
    }
    const documentPath = item.documentPath ? path.join(root, item.documentPath) : "";
    if (documentPath && !fs.existsSync(documentPath)) {
      throw new Error(`Missing carousel PDF for ${item.id}: ${item.documentPath}`);
    }
    const linkedInId = documentPath
      ? await publishPost(item.text, "", { documentPath, documentTitle: item.documentTitle })
      : await publishPost(item.text, resolveImagePath(item));
    markPublished(item, linkedInId);
    console.log(`Published ${item.id} for ${dateArg}: ${linkedInId}`);
  }
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { resolveImagePath };
