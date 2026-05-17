import { readFileSync, existsSync } from "node:fs";

const requiredFiles = ["index.html", "src/styles.css", "src/app.js", "manifest.webmanifest", "service-worker.js"];
const missing = requiredFiles.filter(file => !existsSync(file));
if (missing.length) throw new Error(`Missing required files: ${missing.join(", ")}`);

const html = readFileSync("index.html", "utf8");
const js = readFileSync("src/app.js", "utf8");
const css = readFileSync("src/styles.css", "utf8");
const manifest = JSON.parse(readFileSync("manifest.webmanifest", "utf8"));

const requiredText = [
  "Cinema", "Trending Movies", "Popular Worldwide", "Latest Releases", "Top Rated Movies",
  "Hollywood Movies", "Bollywood Movies", "South Indian Movies", "Weekly Plan", "₹1",
  "Monthly Plan", "₹111", "Yearly Plan", "₹1111", "7369075866@superyes",
  "Hindi", "English", "Original Language", "720p", "1080p Full HD", "4K Ultra HD"
];

const combined = `${html}\n${js}\n${css}`;
const absent = requiredText.filter(text => !combined.includes(text));
if (absent.length) throw new Error(`Missing required product copy: ${absent.join(", ")}`);
if (manifest.name !== "Cinema Premium OTT") throw new Error("Manifest name is incorrect");
if (!css.includes("@media (max-width: 680px)")) throw new Error("Mobile responsive media query is missing");
if (!js.includes("serviceWorker")) throw new Error("PWA service worker registration is missing");

console.log("Cinema static app validation passed.");
