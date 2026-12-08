// Renders scripts/resume.html to public/Ananya_Rajput_Resume.pdf (run: node scripts/make-resume.js)
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto("file://" + path.resolve(__dirname, "resume.html"));
  await p.pdf({ path: path.resolve(__dirname, "../public/Ananya_Rajput_Resume.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
