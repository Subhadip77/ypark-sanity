#!/usr/bin/env node
// Seeds the DRAFT copy from docs/07-content-seo-blog.md into the Sanity development dataset.
// Usage: node --env-file=web/.env.local scripts/seed-sanity.mjs [--dry-run | --ndjson]
// Writes only drafts (drafts.<id>) and only when missing, so editor work is never overwritten.
// --ndjson writes scripts/seed-development.ndjson instead and sends nothing to Sanity.
// Fields that doc 07 does not supply are left empty on purpose: the Owner writes them in Studio.
import { readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const DRY_RUN = process.argv.includes("--dry-run");
const NDJSON = process.argv.includes("--ndjson");
const NDJSON_PATH = join(ROOT, "scripts/seed-development.ndjson");
const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET;
const API_VERSION = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01";
const TOKEN = process.env.SANITY_API_WRITE_TOKEN;

function readClaimStatuses() {
  const text = readFileSync(join(ROOT, "docs/claims-register.md"), "utf8");
  const statuses = new Map();
  for (const line of text.split("\n")) {
    const cells = line.split("|").map((cell) => cell.trim());
    if (/^C-\d{3}$/.test(cells[1] ?? "")) statuses.set(cells[1], cells[5] ?? "");
  }
  return statuses;
}

const seo = (title, description) => ({ _type: "seo", title, description });
const cta = (label, target) => ({ _type: "cta", label, target });
const tile = (key, title, visual, claimId) => ({
  _type: "featureTile",
  _key: key,
  title,
  size: "m",
  ...(visual ? { visual } : {}),
  ...(claimId ? { claimId } : {}),
});
const listItem = (key, title, claimId) => ({
  _type: "listItem",
  _key: key,
  title,
  ...(claimId ? { claimId } : {}),
});
const hero = (headline, subheadline) => ({
  _type: "heroBlock",
  headline,
  ...(subheadline ? { subheadline } : {}),
});
const journeyStep = (key, label, title, app) => ({
  _type: "journeyStep",
  _key: key,
  label,
  title,
  app,
});
const journey = {
  _type: "journey",
  steps: [
    journeyStep("search", "Step 1", "Search", "ypark"),
    journeyStep("book", "Step 2", "Book", "ypark"),
    journeyStep("pay", "Step 3", "Pay", "ypark"),
    journeyStep("monitor", "Step 4", "Monitor", "ypartner"),
    journeyStep("analyze", "Step 5", "Analyze", "yadmin"),
  ],
};

const SEED = [
  {
    id: "siteSettings",
    type: "siteSettings",
    body: {
      siteName: "YPark",
      tagline: "One platform. Every parking journey.",
      contact: { email: "sales@prothomai.com", city: "Kolkata, West Bengal, India" },
      productStatus: {
        ypartner: { status: "live" },
        yadmin: { status: "coming-soon" },
        yparkApp: { status: "coming-soon" },
      },
      primaryCta: { label: "Get YPartner", target: "product:ypartner" },
      secondaryCta: { label: "Talk to us", href: "/contact/" },
      footer: { legalLine: "A product of Prothom Analytica India" },
    },
  },
  {
    id: "homePage",
    type: "homePage",
    body: {
      hero: hero(
        "One platform. Every parking journey.",
        "From finding a spot to counting the day's collections, YPark connects every part of parking in one place.",
      ),
      audienceTabs: [
        {
          _type: "audienceTab",
          _key: "owners",
          key: "owners",
          title: "Parking owners",
          promise: "Run your lot from your phone.",
          bullets: ["Entries and exits", "Collections", "Activity in one place"],
        },
        {
          _type: "audienceTab",
          _key: "cities",
          key: "cities",
          title: "Cities and enterprises",
          promise: "Every zone. One dashboard.",
          bullets: ["Zones overview", "Activity", "Revenue transparency"],
        },
        {
          _type: "audienceTab",
          _key: "drivers",
          key: "drivers",
          title: "Drivers",
          promise: "Know before you go.",
          bullets: [
            "Will search nearby",
            "Will show what is free",
            "Will let you book",
            "Will let you pay",
          ],
        },
      ],
      journey,
      bento: {
        tiles: [
          tile("entries", "See every entry and exit as it happens", "entries-exits"),
          tile("collections", "Collections in one place, no cash counting", "collections", "C-005"),
          tile("vehicles", "Cars and two-wheelers", "vehicle-types", "C-006"),
          tile("payments", "UPI and QR payments", "payments", "C-005"),
          {
            ...tile("zones", "Every zone on one dashboard", "zones", "C-002"),
            body: "YAdmin is coming soon.",
          },
          {
            ...tile("booking", "Find and book a spot before you leave", "booking", "C-002"),
            body: "The YPark app is coming soon.",
          },
        ],
      },
      finalCta: { kind: "default" },
      seo: seo(
        "YPark: digital parking platform for India",
        "One platform for parking owners, cities and drivers. Run your lot from your phone with YPartner.",
      ),
    },
  },
  {
    id: "ownersPage",
    type: "ownersPage",
    body: {
      hero: hero("Run your lot from your phone."),
      capabilities: {
        _type: "featureGrid",
        tiles: [
          tile("entries", "Entries and exits", "entries-exits"),
          tile("collections", "Collections", "collections"),
          tile("activity", "Activity in one place"),
        ],
      },
      audiences: {
        _type: "listSection",
        title: "Who it is for",
        items: [
          listItem("lot-owners", "Lot owners"),
          listItem("malls-offices", "Malls and offices"),
          listItem("housing-societies", "Housing societies"),
          listItem("event-venues", "Event venues"),
        ],
      },
      finalCta: { _type: "ctaBlock", cta: cta("Get YPartner", "product:ypartner") },
      seo: seo(
        "YPartner: run your parking lot from your phone",
        "Manage entries, exits and collections digitally. YPartner is available on Google Play.",
      ),
    },
  },
  {
    id: "citiesPage",
    type: "citiesPage",
    body: {
      hero: hero("Every zone. One dashboard."),
      problem: {
        _type: "textSection",
        title: "The problem in plain words",
        body: "Unmanaged zones, cash and no visibility.",
      },
      whatItShows: {
        _type: "listSection",
        title: "What YAdmin will show",
        items: [
          listItem("zones-overview", "Zones overview"),
          listItem("activity", "Activity"),
          listItem("revenue-transparency", "Revenue transparency"),
        ],
      },
      talkToUs: { _type: "textSection", title: "Talk to us" },
      finalCta: { _type: "ctaBlock", cta: cta("Join the waitlist", "product:yadmin") },
      seo: seo(
        "YAdmin: every parking zone on one dashboard",
        "YAdmin will give cities and enterprises one view of every parking zone. Join the waitlist.",
      ),
    },
  },
  {
    id: "driversPage",
    type: "driversPage",
    body: {
      hero: hero("Know before you go."),
      whatItWillDo: {
        _type: "listSection",
        title: "What it will do",
        items: [
          listItem("search", "Search nearby", "C-008"),
          listItem("see-free", "See what is free", "C-008"),
          listItem("book", "Book"),
          listItem("pay", "Pay"),
        ],
      },
      waitlist: { _type: "textSection", title: "Join the waitlist" },
      finalCta: { _type: "ctaBlock", cta: cta("Join the waitlist", "product:yparkApp") },
      seo: seo(
        "YPark app: know before you go",
        "The YPark app will help you find and book parking before you leave. It is coming soon. Join the waitlist.",
      ),
    },
  },
  {
    id: "howItWorksPage",
    type: "howItWorksPage",
    body: {
      journey,
      seo: seo(
        "How YPark works: search, book, pay, monitor",
        "Follow one parking journey across the YPark driver app, YPartner and YAdmin.",
      ),
    },
  },
  {
    id: "aboutPage",
    type: "aboutPage",
    body: {
      prothomAi:
        "YPark is a product of Prothom Analytica India (Prothom AI), Kolkata, West Bengal.",
      seo: seo(
        "About YPark and Prothom Analytica India",
        "The team in Kolkata building a connected parking platform for India.",
      ),
    },
  },
  {
    id: "contactPage",
    type: "contactPage",
    body: {
      consentLine:
        "I agree that YPark may contact me about this request. See the Privacy Policy.",
      seo: seo(
        "Contact YPark",
        "Talk to the YPark team about parking for your lot, campus or city.",
      ),
    },
  },
  ...[
    ["parking-owners", "Parking owners"],
    ["cities-and-enterprises", "Cities and enterprises"],
    ["drivers", "Drivers"],
    ["company", "Company"],
  ].map(([slug, title]) => ({
    id: `category-${slug}`,
    type: "category",
    body: { title, slug: { _type: "slug", current: slug } },
  })),
];

const DRAFT_NOTE = "DRAFT copy, needs approval";

function documents() {
  return SEED.map(({ id, type, body }) => ({
    _id: `drafts.${id}`,
    _type: type,
    draftNote: DRAFT_NOTE,
    ...body,
  }));
}

function claimIdsIn(value, found = []) {
  if (Array.isArray(value)) value.forEach((item) => claimIdsIn(item, found));
  else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      if (key === "claimId") found.push(child);
      else claimIdsIn(child, found);
    }
  }
  return found;
}

function datasetProblems() {
  if (!DATASET) return ["NEXT_PUBLIC_SANITY_DATASET is not set."];
  if (DATASET === "production") return ["Refusing to seed the production dataset."];
  if (DATASET !== "development")
    return [`Refusing to seed dataset "${DATASET}". Only "development" is allowed.`];
  return [];
}

function targetProblems() {
  const problems = [];
  if (!PROJECT_ID) problems.push("NEXT_PUBLIC_SANITY_PROJECT_ID is not set.");
  problems.push(...datasetProblems());
  if (!DRY_RUN && !TOKEN) problems.push("SANITY_API_WRITE_TOKEN is not set.");
  return problems;
}

function writeNdjson(docs) {
  writeFileSync(NDJSON_PATH, docs.map((doc) => JSON.stringify(doc)).join("\n") + "\n");
  console.log(
    `Wrote ${docs.length} drafts to ${relative(ROOT, NDJSON_PATH)}. Nothing was sent to Sanity.`,
  );
}

async function writeDrafts(docs) {
  const url = `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/mutate/${DATASET}?returnIds=true`;
  const mutations = docs.map((doc) => ({ createIfNotExists: doc }));
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ mutations }),
  });
  if (!response.ok) {
    throw new Error(`Sanity rejected the seed with HTTP ${response.status}. Nothing was partly written.`);
  }
  const { results = [] } = await response.json();
  const created = results.filter((result) => result.operation === "create").length;
  console.log(`Seed finished: ${created} created, ${results.length - created} already existed (kept).`);
}

async function main() {
  const docs = documents();
  const statuses = readClaimStatuses();
  const problems = [];
  const pending = new Set();
  for (const claimId of claimIdsIn(docs)) {
    if (!statuses.has(claimId)) problems.push(`Unknown claim ID ${claimId} (not in docs/claims-register.md).`);
    else if (!statuses.get(claimId).startsWith("Approved")) pending.add(claimId);
  }
  if (NDJSON) {
    const refusals = [...problems, ...datasetProblems()];
    if (refusals.length) {
      console.error(refusals.map((problem) => `- ${problem}`).join("\n"));
      process.exit(1);
    }
    writeNdjson(docs);
    return;
  }

  const target = targetProblems();

  console.log(`Target: ${PROJECT_ID ?? "(no project)"} / ${DATASET ?? "(no dataset)"}`);
  console.log(`Documents: ${docs.length}, all as drafts (drafts.<id>), create only if missing.`);
  console.log(`Pending claims written as drafts only: ${[...pending].join(", ") || "none"}`);

  if (DRY_RUN) {
    for (const doc of docs) console.log(JSON.stringify(doc, null, 2));
    for (const problem of [...problems, ...target]) console.log(`A real run would refuse: ${problem}`);
    console.log("Dry run: nothing was written.");
    return;
  }

  const refusals = [...problems, ...target];
  if (refusals.length) {
    console.error(refusals.map((problem) => `- ${problem}`).join("\n"));
    process.exit(1);
  }
  await writeDrafts(docs);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
