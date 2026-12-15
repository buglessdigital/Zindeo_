// Generates docs/moodle/ready-deliverables/Zindeo-PP-1.0.pptx (COMP 4910 Project Presentation, 19.12.2026)
// Usage: NODE_PATH=<dir containing node_modules with pptxgenjs> node pp-1.0.js <output.pptx> [apply_theme.js]
// Structure follows the course examples (8-Project Presentation (PP)); content from RSD 2.0, DSD 1.0 and docs/.
// Figures: docs/course/src/figures (see figures/README.md)
const path = require("path");
const pptxgen = require("pptxgenjs");

const FIG = path.join(__dirname, "figures");
const OUT = process.argv[2] || "Zindeo-PP-1.0.pptx";
const APPLY_THEME = process.argv[3];
const DATE = "19.12.2026";

const THEME = {
  name: "Zindeo",
  headFontFace: "Cambria",
  bodyFontFace: "Arial",
  colors: {
    dk1: "1F1D1A", lt1: "FFFFFF", dk2: "55514A", lt2: "F2F0EC",
    accent1: "C2412D", // paprika
    accent2: "5E6B3B", // olive
    accent3: "8A857C",
    accent4: "E3A33B",
    accent5: "2F5D62",
    accent6: "D8D3CA",
    hlink: "2F5D62", folHlink: "5E6B3B",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Zindeo – Project Presentation";
pres.author = "Taner Yıldırım, Yavuz Tuğcan, Ece Coşdur";
pres.subject = "COMP 4910 Senior Design Project I, Fall 2026";
const C = pres.SchemeColor;
const W = 13.333, M = 0.6, CW = W - 2 * M;

// ---------- layouts ----------
const footer = (x, w, align) => ({
  text: {
    text: `Zindeo  ·  COMP 4910 Project Presentation  ·  ${DATE}`,
    options: { x, y: 6.95, w, h: 0.3, fontSize: 10, color: C.text2, align, valign: "middle", margin: 0 },
  },
});
pres.defineSlideMaster({
  title: "Title",
  background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 2.05, w: 6.9, h: 1.3, fontFace: THEME.headFontFace, fontSize: 66, color: C.text1, align: "left", valign: "bottom", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "Content",
  background: { color: C.background1 },
  margin: [0.4, M, 0.7, M],
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.4, w: CW, h: 0.85, fontFace: THEME.headFontFace, fontSize: 32, color: C.text1, align: "left", valign: "top", margin: 0 }, text: "" } },
    footer(M, 8, "left"),
  ],
  slideNumber: { x: W - M - 0.6, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: C.text2, align: "right", valign: "middle", margin: 0 },
});

// ---------- helpers ----------
let n = 0;
const obj = (s) => `${s}-${++n}`;
const T = (slide, text, o) => slide.addText(text, { isTextBox: true, margin: 0, objectName: obj("text"), ...o });
const content = (title, section) => {
  const s = pres.addSlide({ masterName: "Content", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  return s;
};
const lead = (s, text, y = 1.2) => T(s, text, { x: M, y, w: CW, h: 0.45, fontSize: 18, color: C.text2 });
const img = (s, file, x, y, w, h, alt) => s.addImage({ path: path.join(FIG, file), x, y, w, h, altText: alt, objectName: obj("figure") });
const arrow = (s, x1, y1, x2, y2, color = C.accent3) =>
  s.addShape(pres.shapes.LINE, { x: x1, y: y1, w: x2 - x1, h: y2 - y1, line: { color, width: 1.5, endArrowType: "triangle" }, objectName: obj("arrow") });

// Top-down plate with a Turkish meal: karnıyarık, pilav and cacık. Used as the deck's motif.
function plate(s, cx, cy, r) {
  const oval = (dx, dy, rw, rh, fill, line, rotate = 0) =>
    s.addShape(pres.shapes.OVAL, { x: cx + dx * r - rw * r, y: cy + dy * r - rh * r, w: 2 * rw * r, h: 2 * rh * r, fill: { color: fill }, line: line ? { color: line, width: 0.75 } : { type: "none" }, rotate, objectName: obj("plate") });
  oval(0, 0, 1, 1, "FFFFFF", "CFC9BF");
  oval(0, 0, 0.8, 0.8, "FFFFFF", "E6E2DA");
  // pilav
  oval(-0.28, 0.2, 0.38, 0.3, "F3EEDF", "E2D9C3", 20);
  for (const [dx, dy] of [[-0.4, 0.14], [-0.25, 0.3], [-0.16, 0.1], [-0.38, 0.32], [-0.3, 0.05]])
    oval(dx, dy, 0.035, 0.018, "FBF8F0", "E9E1CC", 30);
  // karnıyarık: eggplant with minced meat filling
  oval(0.2, -0.12, 0.42, 0.2, "4A2B4E", null, -30);
  oval(0.2, -0.12, 0.3, 0.1, "9C3A25", null, -30);
  oval(0.12, -0.08, 0.05, 0.05, "C2412D", null);
  oval(0.27, -0.17, 0.05, 0.05, "C2412D", null);
  oval(0.2, -0.2, 0.03, 0.03, "6E8F3A", null);
  // cacık bowl
  oval(0.3, 0.42, 0.2, 0.2, "FFFFFF", "CFC9BF");
  oval(0.3, 0.42, 0.15, 0.15, "E4EBD3", null);
  oval(0.26, 0.4, 0.03, 0.02, "7E9A55", null);
  oval(0.34, 0.45, 0.03, 0.02, "7E9A55", null);
}

// Phone showing the scan result screen of Zindeo (UC-4.2 Log Meal by Photo)
const MEAL = [["Karnıyarık", "220 g", "286 kcal"], ["Pilav", "150 g", "210 kcal"], ["Cacık", "120 g", "54 kcal"]];
function phone(s, x, y, h) {
  const w = h * 0.49, b = 0.1, sx = x + b, sy = y + b, sw = w - 2 * b, sh = h - 2 * b;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.32, fill: { color: C.text1 }, line: { type: "none" }, objectName: obj("phone") });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: sx, y: sy, w: sw, h: sh, rectRadius: 0.24, fill: { color: C.background1 }, line: { type: "none" }, objectName: obj("phone") });
  const px = sx + 0.18, pw = sw - 0.36;
  T(s, "Lunch  ·  13:05", { x: px, y: sy + 0.25, w: pw, h: 0.25, fontSize: 10, color: C.text2 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px, y: sy + 0.55, w: pw, h: sh * 0.32, rectRadius: 0.1, fill: { color: C.background2 }, line: { type: "none" }, objectName: obj("phone") });
  plate(s, px + pw / 2, sy + 0.55 + sh * 0.16, sh * 0.135);
  let ry = sy + 0.68 + sh * 0.32;
  for (const [name, g, kcal] of MEAL) {
    T(s, name, { x: px, y: ry, w: pw * 0.5, h: 0.28, fontSize: 11, bold: true, color: C.text1 });
    T(s, g, { x: px + pw * 0.45, y: ry, w: pw * 0.22, h: 0.28, fontSize: 11, color: C.text2 });
    T(s, kcal, { x: px + pw * 0.62, y: ry, w: pw * 0.38, h: 0.28, fontSize: 11, color: C.text1, align: "right" });
    ry += 0.36;
  }
  s.addShape(pres.shapes.LINE, { x: px, y: ry + 0.02, w: pw, h: 0, line: { color: C.accent6, width: 0.75 }, objectName: obj("phone") });
  T(s, "Total", { x: px, y: ry + 0.12, w: pw * 0.5, h: 0.3, fontSize: 12, bold: true, color: C.text1 });
  T(s, "550 kcal", { x: px + pw * 0.4, y: ry + 0.12, w: pw * 0.6, h: 0.3, fontSize: 12, bold: true, color: C.accent1, align: "right" });
  s.addText("Confirm and log", { shape: pres.shapes.ROUNDED_RECTANGLE, x: px, y: sy + sh - 0.75, w: pw, h: 0.45, rectRadius: 0.22, fill: { color: C.accent1 }, color: C.background1, fontSize: 12, bold: true, align: "center", valign: "middle", margin: 0, objectName: obj("phone") });
}

// ---------- slides ----------
// 1. Title
pres.addSection({ title: "Introduction" });
{
  const s = pres.addSlide({ masterName: "Title", sectionTitle: "Introduction" });
  T(s, "COMP 4910 Senior Design Project I  ·  Project Presentation, Fall 2026", { x: M, y: 1.45, w: 7, h: 0.35, fontSize: 14, color: C.accent1, bold: true });
  s.addText("Zindeo", { placeholder: "title" });
  T(s, "A calorie tracking app with on-device food recognition", { x: M, y: 3.45, w: 6.6, h: 0.9, fontSize: 24, fontFace: THEME.headFontFace, color: C.text2, valign: "top" });
  T(s, [
    { text: "Taner Yıldırım  ·  Yavuz Tuğcan  ·  Ece Coşdur", options: { bold: true, color: C.text1, breakLine: true } },
    { text: "Advisor: Dr. Arman Savran", options: { color: C.text2, breakLine: true } },
    { text: `Department of Computer Engineering, Yaşar University  ·  ${DATE}  ·  v1.0`, options: { color: C.text2 } },
  ], { x: M, y: 5.0, w: 7.2, h: 1.2, fontSize: 14, paraSpaceAfter: 6, valign: "top" });
  plate(s, 10.3, 3.45, 2.2);
  s.addShape(pres.shapes.LINE, { x: 8.1, y: 6.05, w: 4.4, h: 0, line: { color: C.accent3, width: 1, beginArrowType: "triangle", endArrowType: "triangle" }, objectName: obj("dimension") });
  T(s, "≈ 26 cm", { x: 9.8, y: 6.2, w: 1, h: 0.3, fontSize: 12, color: C.text2, align: "center" });
  s.addNotes("Good morning. We are Taner, Yavuz and Ece, and our advisor is Dr. Arman Savran. Our project is Zindeo: a calorie tracking app that recognises Turkish dishes from a photo and estimates the portion using the plate itself as a reference.");
}

// 2. Outline
{
  const s = content("Outline", "Introduction");
  const items = ["Motivation", "What Zindeo does", "Existing systems", "Project goals", "Two-phase recognition", "Requirements", "Architecture", "Portion estimation", "Privacy and safety", "Work done so far", "Plan for COMP 4920", "Conclusions"];
  items.forEach((t, i) => {
    const col = Math.floor(i / 6), row = i % 6;
    const x = M + col * 6.1, y = 1.55 + row * 0.82;
    T(s, String(i + 1).padStart(2, "0"), { x, y, w: 0.8, h: 0.5, fontSize: 24, fontFace: THEME.headFontFace, bold: true, color: C.accent1, valign: "middle" });
    T(s, t, { x: x + 0.9, y, w: 4.8, h: 0.5, fontSize: 20, color: C.text1, valign: "middle" });
  });
  s.addNotes("This is the order of the presentation: why we chose this problem, what the app does, how it compares to existing apps, our goals and design, and finally what we have done so far and what comes next semester.");
}

// 3. Motivation
pres.addSection({ title: "Problem and product" });
{
  const s = content("Motivation: calorie tracking works, but people quit", "Problem and product");
  const probs = [
    ["Logging is tedious", "Searching every food and guessing its grams, 3–5 times a day, makes most users give up within weeks."],
    ["Turkish food is missing", "Global apps are built on Western foods. Home dishes like karnıyarık or ezogelin are missing or misrecognised."],
    ["Portions are guessed", "“One bowl” or “200 g” is a guess for most people and the largest source of calorie error."],
    ["Scans need the cloud", "Photo recognition stops without internet, sends the photo away and costs money on every scan."],
  ];
  probs.forEach(([h, b], i) => {
    const x = M + (i % 2) * 3.55, y = 1.55 + Math.floor(i / 2) * 2.45;
    T(s, h, { x, y, w: 3.3, h: 0.4, fontSize: 17, bold: true, color: C.text1 });
    T(s, b, { x, y: y + 0.5, w: 3.25, h: 1.6, fontSize: 14, color: C.text2, valign: "top", lineSpacingMultiple: 1.1 });
  });
  // Our own test as the visual
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.0, y: 1.55, w: 4.73, h: 4.9, rectRadius: 0.15, fill: { color: C.background2 }, line: { type: "none" }, objectName: obj("panel") });
  T(s, "Our own test", { x: 8.4, y: 1.85, w: 4, h: 0.35, fontSize: 14, bold: true, color: C.accent1 });
  plate(s, 10.37, 3.25, 0.95);
  T(s, [
    { text: "Photo of karnıyarık", options: { breakLine: true } },
    { text: "FatSecret answer: ", options: { color: C.text2 } },
    { text: "“etli yufka”", options: { bold: true, color: C.accent1 } },
  ], { x: 8.4, y: 4.45, w: 4, h: 0.75, fontSize: 16, color: C.text1, valign: "top", paraSpaceAfter: 4 });
  T(s, "The closest Turkish-food apps (Kalorita, Neyedim) are iOS only and publish no accuracy.", { x: 8.4, y: 5.35, w: 3.95, h: 0.8, fontSize: 12, color: C.text2, valign: "top" });
  s.addNotes("Calorie tracking is effective, but people stop doing it. We found four reasons. In our own test, FatSecret recognised a photo of karnıyarık as 'etli yufka'. That is the gap we want to close: fast logging that actually knows Turkish food.");
}

// 4. What Zindeo does
{
  const s = content("What Zindeo does", "Problem and product");
  lead(s, "Take a photo of the plate, check the result, log the meal. Goal: under 10 seconds per meal.");
  phone(s, 1.3, 1.85, 4.85);
  const steps = [
    ["Photo", "The user takes a photo of the plate, or uses search or a barcode."],
    ["Recognise", "Each food on the plate is recognised separately. If the model is not sure, it offers 2–3 options."],
    ["Estimate grams", "The plate is used as a size reference to estimate the weight of each food."],
    ["Calculate", "Calories and macros come from the Zindeo food catalogue, never from the AI itself."],
    ["Track", "Daily targets from weight, height, age, activity and goal; dashboard and weight chart."],
  ];
  steps.forEach(([h, b], i) => {
    const y = 1.95 + i * 0.95;
    T(s, String(i + 1), { x: 5.0, y, w: 0.5, h: 0.5, fontSize: 26, fontFace: THEME.headFontFace, bold: true, color: C.accent1 });
    T(s, h, { x: 5.6, y: y + 0.02, w: 6.9, h: 0.35, fontSize: 18, bold: true, color: C.text1 });
    T(s, b, { x: 5.6, y: y + 0.38, w: 6.9, h: 0.5, fontSize: 14, color: C.text2, valign: "top" });
  });
  s.addNotes("This is the main flow, use case 4.2 Log Meal by Photo. The AI only says what the food is and how many grams it is; the nutrition values always come from our own catalogue, so search, photo and barcode give the same numbers. Freemium: tracking is free, unlimited scans are Premium.");
}

// 5. Existing systems
{
  const s = content("Existing systems", "Problem and product");
  lead(s, "We analysed 10 apps. None states that recognition runs on the phone.");
  const hdr = ["App", "Market", "Photo recognition", "Portion estimate", "Turkish food", "On the phone"];
  const rows = [
    ["FatSecret", "Global", "Yes (cloud)", "Suggested portion", "Weak in our test", "No"],
    ["MyFitnessPal", "Global", "Premium", "Not yet", "Not stated", "Not stated"],
    ["Cal AI", "Global", "Yes", "Depth sensor", "Not stated", "Not stated"],
    ["Foodvisor", "Global", "Yes", "Focus distance + area", "Not stated", "Not stated"],
    ["Diyetkolik", "Turkey", "Beta", "Not stated", "Turkish content", "Not stated"],
    ["Neyedim", "Turkey", "Yes, iOS only", "Manual g / ml", "Main focus", "Not stated"],
    ["Kalorita", "Turkey", "Yes, iOS only", "Finger as reference", "Main focus", "Not stated"],
    ["Zindeo", "Turkey first", "Yes, iOS + Android", "Plate as reference", "100+ dishes", "Yes (Phase 2)"],
  ];
  const cellOpts = (r, i) => ({ fontSize: 13, color: r === rows.length - 1 ? C.accent1 : C.text1, bold: r === rows.length - 1 || i === 0, valign: "middle", margin: [0, 0.08, 0, 0.08], border: { type: "solid", pt: 0.75, color: THEME.colors.accent6 }, fill: r === rows.length - 1 ? { color: C.background2 } : undefined });
  s.addTable([
    hdr.map((h) => ({ text: h, options: { fontSize: 13, bold: true, color: C.text2, valign: "middle", margin: [0, 0.08, 0, 0.08], border: { type: "solid", pt: 0.75, color: THEME.colors.accent6 } } })),
    ...rows.map((r, ri) => r.map((t, i) => ({ text: t, options: cellOpts(ri, i) }))),
  ], { x: M, y: 1.8, w: CW, colW: [1.9, 1.5, 2.2, 2.4, 2.2, 1.9], rowH: 0.5, objectName: obj("table") });
  T(s, "Source: Zindeo RSD 1.0, competitor analysis (October 2026). Company claims were not verified.", { x: M, y: 6.4, w: CW, h: 0.3, fontSize: 10, color: C.text2 });
  s.addNotes("We looked at ten apps, seven are shown here. Global apps do not focus on Turkish food. The Turkish ones are iOS only and do not explain their method or accuracy. Our difference: plate-based portion estimation that needs no depth sensor, iOS and Android, and a model that will run on the phone.");
}

// 6. Goals
{
  const s = content("Project goals", "Problem and product");
  lead(s, "Measurable targets from our Project Assignment Form, tested on a fixed Turkish-food test set.");
  const stats = [["100+", "Turkish dishes recognised"], ["≥ 80%", "recognition accuracy"], ["< 25%", "calorie error per meal"], ["< 30 MB", "model size on the phone"], ["< 1 s", "recognition time on the phone"]];
  const cw = CW / 5;
  stats.forEach(([v, l], i) => {
    const x = M + i * cw;
    T(s, v, { x, y: 2.45, w: cw - 0.2, h: 1.1, fontSize: 40, fontFace: THEME.headFontFace, bold: true, color: i < 3 ? C.accent1 : C.accent2 });
    T(s, l, { x, y: 3.6, w: cw - 0.3, h: 0.8, fontSize: 16, color: C.text1, valign: "top" });
  });
  T(s, [
    { text: "Accuracy and calorie error", options: { bold: true, color: C.accent1 } },
    { text: " are about quality.   ", options: { color: C.text2 } },
    { text: "Size and speed", options: { bold: true, color: C.accent2 } },
    { text: " are what make the model usable offline on an ordinary phone.", options: { color: C.text2 } },
  ], { x: M, y: 5.2, w: CW, h: 0.5, fontSize: 16 });
  s.addNotes("These are the engineering targets we committed to in the PAF. The first three are about quality: at least 100 Turkish dishes, at least 80 percent accuracy, and calorie error under 25 percent. The last two are what make on-device recognition realistic: a small and fast model.");
}

// 7. Two-phase recognition
pres.addSection({ title: "Design" });
{
  const s = content("Two-phase recognition strategy", "Design");
  img(s, "fig-1-2-two-phase.png", M, 1.45, CW, CW * 740 / 2340, "Two-phase recognition: cloud model in Phase 1, Zindeo on-device model in Phase 2, trained on labelled photos");
  const cols = [
    ["Phase 1  ·  this year", "A cloud vision-language model, called through our backend. The app can launch early and real users create labelled data."],
    ["Phase 2  ·  COMP 4920", "Our own PyTorch model runs on the phone. The cloud model stays only as a fallback when the model is not sure."],
    ["One rule in both phases", "The AI returns only food codes, confidence and grams. Calories always come from the catalogue."],
  ];
  cols.forEach(([h, b], i) => {
    const x = M + i * (CW / 3);
    T(s, h, { x, y: 5.45, w: CW / 3 - 0.35, h: 0.35, fontSize: 16, bold: true, color: i === 2 ? C.accent1 : C.text1 });
    T(s, b, { x, y: 5.82, w: CW / 3 - 0.35, h: 0.95, fontSize: 14, color: C.text2, valign: "top" });
  });
  s.addNotes("We do not wait for our own model to have a working app. In Phase 1 a cloud model does the recognition. Every time a user confirms or corrects a result, and only if they gave consent, we get a labelled photo. That data trains our own model in Phase 2. Because recognition sits behind one interface, switching phases does not change the rest of the app.");
}

// 8. Requirements
{
  const s = content("Requirements: 40 use cases in 10 packages", "Design");
  img(s, "uml/uc-packages.png", 5.0, 1.5, 7.73, 7.73 * 830 / 1620, "Use case packages UC-1 to UC-10 and their dependencies");
  T(s, [
    { text: "RSD 1.0", options: { bold: true, color: C.text1, breakLine: true } },
    { text: "Textual functional and non-functional requirements", options: { color: C.text2, breakLine: true } },
    { text: " ", options: { fontSize: 8, breakLine: true } },
    { text: "RSD 2.0 (UML)", options: { bold: true, color: C.text1, breakLine: true } },
    { text: "Use case, activity, sequence, class and state machine diagrams, with full traceability", options: { color: C.text2, breakLine: true } },
    { text: " ", options: { fontSize: 8, breakLine: true } },
    { text: "Key use cases", options: { bold: true, color: C.text1, breakLine: true } },
    { text: "UC-4.2 Log Meal by Photo", options: { color: C.accent1, breakLine: true } },
    { text: "UC-2.1 Complete Onboarding", options: { color: C.accent1, breakLine: true } },
    { text: "UC-7.2 Manage Consents", options: { color: C.accent1 } },
  ], { x: M, y: 1.6, w: 4.0, h: 4.8, fontSize: 15, valign: "top", paraSpaceAfter: 3 });
  s.addNotes("Our requirements are organised as 40 use cases in ten packages. Meal logging is the centre; it depends on the food catalogue and the subscription. Privacy and consent is a dependency of both account management and goals. The three key use cases are photo logging, onboarding with safe targets, and consent management.");
}

// 9. Architecture
{
  const s = content("Architecture", "Design");
  img(s, "uml/dsd-system.png", M, 1.4, 8.6, 8.6 * 1070 / 1810, "Subsystems of Zindeo and their interfaces (UML component diagram)");
  const dec = [
    ["React Native + Expo", "One codebase for iOS and Android, built by a small team."],
    ["Supabase backend", "Auth, PostgreSQL with row-level security, server functions and private storage from one provider."],
    ["Recognizer interface", "Cloud model and on-device model are interchangeable; the rest of the app does not change."],
    ["Secrets on the server", "API keys, scan limits and Premium status are never trusted to the phone."],
  ];
  dec.forEach(([h, b], i) => {
    const y = 1.5 + i * 1.28;
    T(s, h, { x: 9.55, y, w: 3.18, h: 0.35, fontSize: 16, bold: true, color: C.text1 });
    T(s, b, { x: 9.55, y: y + 0.38, w: 3.18, h: 0.85, fontSize: 13, color: C.text2, valign: "top" });
  });
  s.addNotes("Zindeo has four subsystems: the mobile app, the backend, the catalogue content pipeline and, in Phase 2, the machine learning pipeline. The app never talks to an external service directly; everything goes through the backend, so no secret is on the phone and the scan limit cannot be bypassed.");
}

// 10. Portion estimation
{
  const s = content("Portion estimation with the plate as reference", "Design");
  lead(s, "No depth sensor and no extra object needed: the plate in the photo gives the scale.");
  plate(s, 2.85, 4.05, 1.85);
  s.addShape(pres.shapes.LINE, { x: 1.0, y: 6.15, w: 3.7, h: 0, line: { color: C.accent3, width: 1, beginArrowType: "triangle", endArrowType: "triangle" }, objectName: obj("dimension") });
  T(s, "plate ≈ 26 cm", { x: 2.1, y: 6.25, w: 1.5, h: 0.3, fontSize: 12, color: C.text2, align: "center" });
  const steps = [
    ["Find the plate", "Its known diameter gives centimetres per pixel."],
    ["Segment each food", "Find the region of every item on the plate."],
    ["Area → grams", "grams = area (cm²) × food-specific g/cm², measured by weighing reference portions."],
    ["Grams → nutrients", "kcal = catalogue value per 100 g × grams / 100. The user can adjust the grams."],
  ];
  steps.forEach(([h, b], i) => {
    const y = 1.95 + i * 1.12;
    s.addShape(pres.shapes.OVAL, { x: 5.6, y: y + 0.02, w: 0.48, h: 0.48, fill: { color: C.accent1 }, line: { type: "none" }, objectName: obj("step") });
    T(s, String(i + 1), { x: 5.6, y: y + 0.02, w: 0.48, h: 0.48, fontSize: 16, bold: true, color: C.background1, align: "center", valign: "middle" });
    if (i < steps.length - 1) arrow(s, 5.84, y + 0.58, 5.84, y + 1.08);
    T(s, h, { x: 6.35, y: y + 0.02, w: 6.3, h: 0.35, fontSize: 17, bold: true, color: C.text1 });
    T(s, b, { x: 6.35, y: y + 0.4, w: 6.3, h: 0.6, fontSize: 14, color: C.text2, valign: "top" });
  });
  T(s, "If no plate is found, the default portion of each food is used and the user is told.", { x: 6.35, y: 6.4, w: 6.3, h: 0.35, fontSize: 12, italic: true, color: C.text2 });
  s.addNotes("Portion is the biggest source of calorie error. Cal AI uses a depth sensor, Kalorita asks for a finger next to the plate. We use the plate itself: a standard plate is about 26 centimetres, so it tells us the scale. For each food we will measure grams per square centimetre by weighing reference portions.");
}

// 11. Privacy and safety
{
  const s = content("Privacy and safe targets", "Design");
  const panel = (x, head, sub, items, color) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.45, w: 5.9, h: 4.6, rectRadius: 0.15, fill: { color: C.background2 }, line: { type: "none" }, objectName: obj("panel") });
    T(s, head, { x: x + 0.4, y: 1.75, w: 5.1, h: 0.45, fontSize: 22, fontFace: THEME.headFontFace, bold: true, color });
    T(s, sub, { x: x + 0.4, y: 2.25, w: 5.1, h: 0.35, fontSize: 13, color: C.text2 });
    T(s, items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1 } })), { x: x + 0.4, y: 2.8, w: 5.1, h: 3.6, fontSize: 15, color: C.text1, valign: "top", paraSpaceAfter: 10 });
  };
  panel(M, "Privacy", "Weight and meals are health data under KVKK (Law 6698)", [
    "Explicit consent for health data at sign-up",
    "Separate, optional consent to use photos for training",
    "Consents can be withdrawn at any time",
    "Data export and in-app account deletion",
    "Each user can read only their own rows (row-level security)",
  ], C.accent5);
  panel(M + 6.2, "Safe targets", "The app must not encourage unhealthy goals", [
    "Daily target never below 1,200 kcal (women) or 1,500 kcal (men)",
    "Weight loss at most 1% of body weight per week",
    "No weight-loss goal under 18 or during pregnancy",
    "Targets from the Mifflin-St Jeor equation",
    "No medical advice",
  ], C.accent2);
  s.addNotes("Weight and meal records count as health data under KVKK, so we ask for explicit consent, and training consent is separate and optional. On the health side, the app does not allow dangerously low targets.");
}

// 12. Work done so far
pres.addSection({ title: "Progress" });
{
  const s = content("Work done so far", "Progress");
  const ms = [
    ["09.10", "PAF", "Project signed by advisor"],
    ["30.10", "RSD 1.0", "Textual requirements"],
    ["20.11", "RSD 2.0", "Requirements in UML"],
    ["11.12", "DSD 1.0", "High level design"],
    ["19.12", "Presentation", "Today"],
  ];
  const x0 = M + 0.5, x1 = W - M - 0.5, ly = 2.55, step = (x1 - x0) / (ms.length - 1);
  s.addShape(pres.shapes.LINE, { x: x0, y: ly, w: x1 - x0, h: 0, line: { color: C.accent6, width: 2 }, objectName: obj("timeline") });
  ms.forEach(([d, h, b], i) => {
    const cx = x0 + i * step, last = i === ms.length - 1;
    s.addShape(pres.shapes.OVAL, { x: cx - 0.14, y: ly - 0.14, w: 0.28, h: 0.28, fill: { color: last ? C.background1 : C.accent1 }, line: { color: C.accent1, width: 2 }, objectName: obj("milestone") });
    T(s, d, { x: cx - 1, y: ly - 0.65, w: 2, h: 0.35, fontSize: 14, color: C.text2, align: "center" });
    T(s, h, { x: cx - 1.1, y: ly + 0.3, w: 2.2, h: 0.4, fontSize: 18, bold: true, color: C.text1, align: "center" });
    T(s, b, { x: cx - 1.1, y: ly + 0.7, w: 2.2, h: 0.35, fontSize: 13, color: C.text2, align: "center" });
  });
  const facts = [["10", "competitor apps analysed"], ["32", "papers, datasets and food databases reviewed"], ["40", "use cases modelled in UML"], ["4", "subsystems designed, each decision traced to requirements"]];
  facts.forEach(([v, l], i) => {
    const x = M + i * (CW / 4);
    T(s, v, { x, y: 4.45, w: 2.6, h: 0.8, fontSize: 40, fontFace: THEME.headFontFace, bold: true, color: C.accent1 });
    T(s, l, { x, y: 5.3, w: 2.7, h: 0.8, fontSize: 14, color: C.text1, valign: "top" });
  });
  s.addNotes("All COMP 4910 deliverables so far were submitted on time. Beyond the documents, we analysed ten competitor apps and reviewed 32 papers, datasets and food databases, including TurkishFoods-25, the largest open Turkish food dataset with 25 classes.");
}

// 13. Plan for COMP 4920
{
  const s = content("Plan for COMP 4920", "Progress");
  const plan = [
    ["Build", "Phase 1 app on iOS and Android: onboarding, catalogue search, photo and barcode logging, dashboard, subscription."],
    ["Collect", "Turkish food photos from public datasets, the team and consenting users; weigh reference portions."],
    ["Train", "Our own recognition model in PyTorch; compress it under 30 MB and 1 second."],
    ["Compare", "On-device model against the cloud model on the same Turkish-food test set."],
    ["Launch", "Publish on the App Store and Google Play."],
  ];
  plan.forEach(([h, b], i) => {
    const y = 1.5 + i * 1.0;
    T(s, h, { x: M, y, w: 2.3, h: 0.5, fontSize: 24, fontFace: THEME.headFontFace, bold: true, color: i === 4 ? C.accent2 : C.accent1, valign: "middle" });
    T(s, b, { x: M + 2.5, y, w: 6.9, h: 0.75, fontSize: 16, color: C.text1, valign: "middle" });
  });
  phone(s, 10.25, 1.5, 4.95);
  s.addNotes("Next semester we first build the Phase 1 app and start collecting data, then train our own model, put it on the phone, and compare it with the cloud model on the same test set. The final goal is a real release in both stores.");
}

// 14. Conclusions
pres.addSection({ title: "Closing" });
{
  const s = content("Conclusions", "Closing");
  const pts = [
    ["Real problem, clear gap", "Fast logging is what keeps users; no app recognises Turkish dishes well on both iOS and Android."],
    ["Practical path to our own AI", "Launch with a cloud model, collect consented labelled data, then move recognition onto the phone."],
    ["Trustworthy numbers", "Nutrition always from one catalogue; portion from the plate; options shown when the model is unsure."],
    ["Design is ready", "Requirements and high level design are complete and traceable; implementation starts in COMP 4920."],
  ];
  pts.forEach(([h, b], i) => {
    const x = M + (i % 2) * 6.2, y = 1.6 + Math.floor(i / 2) * 2.4;
    T(s, h, { x, y, w: 5.7, h: 0.45, fontSize: 20, bold: true, color: C.text1 });
    T(s, b, { x, y: y + 0.55, w: 5.7, h: 1.2, fontSize: 15, color: C.text2, valign: "top" });
  });
  s.addNotes("To sum up: the problem is real, the gap is clear, and our path to our own on-device model is realistic because the app produces its own training data from day one.");
}

// 15. References
{
  const s = content("References", "Closing");
  const refs = [
    "Zindeo Team, “Requirements Specifications Document, Rev. 1.0 and 2.0,” COMP 4910, Oct.–Nov. 2026.",
    "Zindeo Team, “Design Specifications Document, Rev. 1.0,” COMP 4910, Dec. 2026.",
    "Zindeo Team, “Competitor Analysis, Literature, Datasets and Method Sources,” internal research document, Oct. 2026.",
    "C. Güngör, F. Baltacı, A. Erdem and E. Erdem, “Turkish Cuisine: A Benchmark Dataset with Turkish Meals for Food Recognition,” SIU 2017, IEEE.",
    "F. Göz, M. Jamil, A. Kavak and S. Bayraktar, “A Confidence-Aware Hybrid Vision–Language Approach for Turkish Food Recognition,” Nutrients, vol. 18, no. 15, 2026.",
    "Q. Thames et al., “Nutrition5k: Towards Automatic Nutritional Understanding of Generic Food,” CVPR 2021.",
    "M. D. Mifflin et al., “A new predictive equation for resting energy expenditure in healthy individuals,” Am. J. Clin. Nutr., vol. 51, no. 2, 1990.",
    "Republic of Türkiye, Law No. 6698 on the Protection of Personal Data (KVKK), 2016.",
    "S. Bennett, S. McRobb and R. Farmer, Object-Oriented Systems Analysis and Design Using UML, 4th ed. McGraw-Hill, 2010.",
  ];
  T(s, refs.map((r, i) => ({ text: `[${i + 1}]  ${r}`, options: { breakLine: i < refs.length - 1 } })), { x: M, y: 1.45, w: CW, h: 5.2, fontSize: 13, color: C.text1, valign: "top", paraSpaceAfter: 8 });
  s.addNotes("These are the main sources; the full lists are in the RSD and DSD.");
}

// 16. Questions
{
  const s = pres.addSlide({ masterName: "Title", sectionTitle: "Closing" });
  s.addText("Thank you", { placeholder: "title" });
  T(s, "Your questions, please", { x: M, y: 3.45, w: 6.6, h: 0.6, fontSize: 26, fontFace: THEME.headFontFace, color: C.accent1 });
  T(s, [
    { text: "Taner Yıldırım, 22070001002", options: { breakLine: true } },
    { text: "Yavuz Tuğcan, 22070001044", options: { breakLine: true } },
    { text: "Ece Coşdur, 22070001050", options: { breakLine: true } },
    { text: `Department of Computer Engineering, Yaşar University  ·  ${DATE}`, options: { color: C.text2 } },
  ], { x: M, y: 4.6, w: 7.2, h: 1.6, fontSize: 15, color: C.text1, valign: "top", paraSpaceAfter: 6 });
  plate(s, 10.3, 3.45, 2.2);
  s.addNotes("Thank you for listening. We are happy to take your questions.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  if (APPLY_THEME) await require(APPLY_THEME).applyTheme(OUT, THEME);
  console.log("Wrote", OUT);
})();
