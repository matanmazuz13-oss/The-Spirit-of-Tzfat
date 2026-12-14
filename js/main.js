/* ===== Settings: change these first ===== */
const SETTINGS = {
  whatsapp: "972587831444",            // international format, no +
  waText: "שלום, הגעתי מהאתר של The Spirit of Tzfat ואשמח לבדוק זמינות",
};

/* Photo paths. build-single.py swaps these two helpers for the bundled copies. */
const photo = (k) => `img/photos/${k}.jpg`;
const thumb = (k) => `img/thumbs/${k}.jpg`;

/* Every photo of the site, once. g = which suite or area it belongs to. */
const PHOTOS = [
  ["villa-view-1", "view", "נוף"], ["villa-view-2", "view", "נוף"], ["villa-view-3", "view", "נוף"],
  ["villa-balcony-1", "view", "המרפסת"], ["villa-balcony-2", "view", "פינת האוכל במרפסת"], ["villa-balcony-3", "view", "פינת האוכל במרפסת"],
  ["villa-balcony-4", "view", "המרפסת"], ["villa-balcony-5", "view", "פינת ישיבה במרפסת"],
  ["villa-lounge", "villa", "הוילה"], ["villa-living-1", "villa", "הסלון ופינת האוכל"], ["villa-living-2", "villa", "הסלון"],
  ["villa-living-3", "villa", "הסלון"], ["villa-kitchen", "villa", "המטבח"], ["villa-welcome", "villa", "הוילה"],
  ["kedma-1", "kedma", "קדמה"], ["kedma-2", "kedma", "קדמה"], ["kedma-3", "kedma", "קדמה"],
  ["kedma-4", "kedma", "קדמה"], ["kedma-5", "kedma", "קדמה"],
  ["negba-1", "negba", "נגבה"], ["negba-2", "negba", "נגבה"], ["negba-3", "negba", "נגבה"],
  ["yama-1", "yama", "ימה"], ["yama-2", "yama", "ימה"], ["yama-3", "yama", "ימה"],
  ["courtyard-1", "common", "החצר"], ["courtyard-2", "common", "החצר"], ["courtyard-3", "common", "החצר"],
  ["courtyard-4", "common", "החצר"], ["dining-1", "common", "חדר האוכל"], ["dining-2", "common", "חדר האוכל"],
  ["dining-3", "common", "חדר האוכל"], ["dining-4", "common", "המטבח"], ["dining-5", "common", "המטבח"],
  ["matat-0", "matat", "השלט בכניסה למתת"], ["matat-1", "matat", "מתת"], ["matat-2", "matat", "מתת"], ["matat-3", "matat", "מתת"],
  ["odem-1", "odem", "אודם"], ["odem-2", "odem", "אודם"], ["odem-3", "odem", "אודם"],
  ["odem-4", "odem", "אודם"], ["odem-5", "odem", "אודם"], ["odem-6", "odem", "אודם"],
  ["dovev-1", "dovev", "דובב"], ["dovev-2", "dovev", "דובב"], ["dovev-3", "dovev", "דובב"], ["dovev-4", "dovev", "דובב"],
  ["meiron-1", "meiron", "מירון"], ["meiron-2", "meiron", "מירון"], ["meiron-3", "meiron", "מירון"],
  ["menara-0", "meiron", "מירון"], ["menara-1", "meiron", "מנרה"], ["menara-2", "meiron", "מנרה"], ["menara-3", "meiron", "מנרה"],
  ["netofa-1", "arbel", "נטופה"], ["netofa-2", "arbel", "נטופה"], ["netofa-3", "arbel", "נטופה"],
  ["gilboa-1", "gilboa", "גלבוע"], ["gilboa-2", "gilboa", "גלבוע"], ["gilboa-3", "gilboa", "גלבוע"],
  ["gilboa-4", "gilboa", "גלבוע"], ["gilboa-5", "gilboa", "גלבוע"],
  ["tavor-1", "tavor", "תבור"], ["tavor-2", "tavor", "תבור"], ["tavor-3", "tavor", "תבור"], ["tavor-4", "tavor", "תבור"],
  ["tavor-5", "tavor", "תבור"], ["tavor-6", "tavor", "תבור"], ["tavor-7", "tavor", "תבור"],
].map(([k, g, alt]) => ({ k, g, alt }));

const VILLA_GROUPS = ["villa", "kedma", "negba", "yama", "view"];

const SUITES = {
  villa: [
    { g: "kedma", name: "סוויטת קדמה", guests: "עד 3", text: "כולל: חדר שינה אחד עם מיטה זוגית וכורסה הנפתחת למיטת יחיד, חדר רחצה, טלוויזיה בכבלים ויחידת מיזוג וחימום. תפוסת שינה מקסימלית: 3 (אופטימלי עבור 2 מבוגרים + ילד אחד)." },
    { g: "negba", name: "סוויטת נגבה", guests: "עד 5", text: "כולל: חדר שינה אחד עם מיטה זוגית וכורסה הנפתחת למיטת יחיד, חדר רחצה צמוד בסגנון ספא וטלוויזיה בכבלים; וסלון עם מטבחון כשר וספה נפתחת. תפוסת שינה מקסימלית: 5 (אופטימלי עבור 2 מבוגרים + 3 ילדים)." },
    { g: "yama", name: "סוויטת ימה", guests: "עד 11", text: "כולל: 2 חדרי שינה עם חדר רחצה אחד משותף בסגנון ספא; סלון הכולל טלוויזיה בכבלים, ספת מיטה, מטבחון כשר ופינת שינה לופט (מתאים לעד 3 ילדים מגיל 12 ומטה); וחדר שינה נוסף אחד עם 2 ספות מתקפלות ואזור משחקים קטן עם צעצועים המתאימים לגילאי 1-8. תפוסת שינה מקסימלית: 11." },
  ],
  khan: [
    { g: "arbel", name: "ארבל & נטופה", guests: "ארבל 2-4 · נטופה 2-5", text: "מסדרון פרטי מפריד בין שתי הסוויטות ומצויד בפינת קפה, מקרר ומיקרוגל. ארבל מצוידת במיטה זוגית, לופט לשני ילדים בוגרים וחדר רחצה פרטי. נטופה: שתי מיטות נפתחות ליחיד, לופט לשני ילדים בוגרים וחדר רחצה פרטי, ומרפסת סוכה בשטח 9 מ״ר." },
    { g: "matat", name: "מתת", guests: "2-4", text: "מתת היא סוויטה גדולה לזוג המצוידת בחדר רחצה, מטבחון ופינת ישיבה. מגולף באבן צפתית אצילית, ייחודו בתקרת הכיפה הגבוהה והיפה." },
    { g: "odem", name: "אודם", guests: "2-6", text: "אודם היא סוויטה גדולה עם מיטה זוגית ולופט עץ לשני ילדים בוגרים. ישנה אפשרות לפתוח ספה איכותית ולהפוך אותה למיטה נוספת. אודם מצויד בחדר רחצה פרטי עם מקלחת ספא." },
    { g: "dovev", name: "דובב", guests: "2-7", text: "דובב היא סוויטה מרווחת בת שני חדרים. החדר הראשון מצויד במיטה זוגית וסלון. חדר השינה הצמוד מצויד במיטת קומותיים איכותית ל-3 ילדים. מצויד בחדר רחצה עם מקלחת." },
    { g: "meiron", name: "מירון & מנרה", guests: "4-13", text: "כניסה פרטית, מופרדות במסדרון. מנרה (2-3): מיטה זוגית, מטבחון, חדר רחצה פרטי ומרפסת המשקיפה לחצר. מירון (2-6): שני חדרים, מיטה זוגית, פינת ישיבה ל-4-6, חדר רחצה, ו״חדר התקרה הנמוך״ שיכול לישון שלושה." },
    { g: "gilboa", name: "גלבוע", guests: "2-5", text: "לגלבוע כניסה נפרדת מהמתחם המרכזי. שני חדרי שינה, חדר הורים עם מיטה זוגית וחדר ילדים עם מיטת קומותיים. מצוידת במטבחון ופינת ישיבה קטנה." },
    { g: "tavor", name: "תבור", guests: "2-5", text: "דירת חדר שינה אחד עם מיטה זוגית ולופט המתאימה לעד 4 ילדים בוגרים. פינת אוכל לעד 10 אנשים, ומטבחון מאובזר (כיריים, מקרר, מיקרוגל, פינת קפה, דוד שבת ופלטת חימום)." },
  ],
};

/* Spaces for the "explore" tabs. Texts from spiritoftzfat.com. */
const SPACES = [
  { id: "balcony", tab: "מרפסת", title: "המרפסת", text: "מרפסת דיסקרטית וגדולה המוצלת על ידי עץ תאנה עתיק המציעה נוף להרים מסביב ופינת ישיבה נוחה עם ערסל, גריל וסוכה מובנית.", photos: ["villa-balcony-1", "villa-balcony-3", "villa-balcony-5", "villa-balcony-2"] },
  { id: "view", tab: "נוף", title: "הנופים עוצרי הנשימה", text: "נוף להרים מסביב.", photos: ["villa-view-2", "villa-view-1", "villa-view-3"] },
  { id: "living", tab: "סלון הוילה", title: "סלון ופינת אוכל", text: "הוילה כוללת סלון ופינת אוכל גדולים, מטבח כשר מצויד למחצה וחדרי רחצה בסגנון ספא.", photos: ["villa-living-1", "villa-living-2", "villa-living-3", "villa-kitchen"] },
  { id: "court", tab: "חצר החאן", title: "החצר", text: "לב המתחם, החצר הפנימית מגלה סימביוזה יוצאת דופן עם כל האתר וחדר האוכל שלו, ניתן להקים בו סוכה ענקית המארח עד 30 איש!", photos: ["courtyard-1", "courtyard-2", "courtyard-3", "courtyard-4"] },
  { id: "dining", tab: "חדר אוכל", title: "חדר האוכל", text: "חדר האוכל הגדול מכיל בנוחות עד 45 איש (מקסימום 55). המטבח מאובזר במלואו לשבת מסורתית ולכל אירוע משפחתי או מקצועי אחר.", photos: ["dining-2", "dining-1", "dining-3", "dining-5"] },
  { id: "rooms", tab: "סוויטות החאן", title: "חאן וחדרי אירוח", text: "עיטור החאן משלב את היופי והאצילות של עץ מלא ואבנים מגולפות ומסייע להרגעה מושלמת.", photos: ["matat-1", "odem-1", "dovev-1", "tavor-3"] },
];

/* "The small details" list. [icon, title, text, place] — texts from spiritoftzfat.com */
const INDEX = [
  ["bed", "מיטות ״יהודיות״", "כל המיטות הזוגיות הן ״יהודיות״ עם מזרונים נוחים ואיכותיים וניתנות להפרדה בקלות.", "החאן"],
  ["bath", "חדר רחצה פרטי", "לכל חדר או סוויטה חדר רחצה פרטי משלו, פינת ישיבה, פינת קפה ומסך טלוויזיה גדול.", "החאן"],
  ["dish", "מטבח כשר", "המטבח כשר לחלוטין וכולל מקרר בגודל משפחתי, כיריים חשמליות לבישול ופינת קפה ותה.", "הוילה"],
  ["candle", "לשבת", "כד מים חמים ופלטת שבת, ערכות קידוש והבדלה, נרות שבת ומפה לשולחן שבת.", "הוילה"],
  ["snow", "מיזוג וחימום", "יחידות מיזוג וחימום בכל חדר (עם אפשרות טיימר שבת).", "הוילה"],
  ["tree", "חצר", "חצר גדולה המוצלת בעצי פרי עתיקים ומרוצפת באבן לבנה.", "החאן"],
  ["people", "ידידותי לילדים", "טרמפולינה אמיתית, שולחן פינג פונג ומשחקי כדור שונים, כדורסל, חצים וקשתות.", "החאן"],
  ["walk", "חמש דקות הליכה", "וילת The Spirit of Tzfat ממוקמת חמש דקות הליכה מהעיר העתיקה של צפת.", "הוילה"],
];
const TICKER = ["מכונת כביסה/מייבש", "טלוויזיה בכבלים", "WiFi", "ערסל", "גריל", "סוכה מובנית", "חניה נגישה", "פינג פונג", "טרמפולינה", "קייטרינג", "סוכה לעד 30 איש", "מגהץ וקרש"];

const PLACE_NOTE = {
  villa: "הוילה היא בית חד-מפלס עם שלוש סוויטות נפרדות (ימה, נגבה וקדמה). האורחים יכולים לבחור לשכור את כל הבית או חדרי אירוח בודדים במחיר יחסי (אפשרות שנייה זו מוצעת רק באמצע השבוע, לא בשבת). תפוסת שינה מקסימלית: 19. ידידותי לילדים.",
  khan: "החאן מורכב מ-9 סוויטות-חדר שינה גדולות ברמה גבוהה הבנויות באבן מגולפת לבנה אצילה והוא מתאים באופן מושלם לצרכי משפחות וקבוצות. החאן מתאים בנוחות עד 45 אנשים.",
};

/* Line icons */
const ICONS = {
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c2.8 0 5 2.2 5 5"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  candle: '<path d="M12 3c1.5 2 1.5 3.2 0 4.5C10.5 6.2 10.5 5 12 3z"/><rect x="9" y="9" width="6" height="12" rx="1"/>',
  walk: '<circle cx="13" cy="4" r="2"/><path d="M10 21l2-6 3 3v3M9 12l2-4 4 2 2 3M11 8l-3 2-1 3"/>',
  view: '<path d="M2 19l6-8 4 5 3-3 7 6z"/><circle cx="17" cy="6" r="2"/>',
  bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.8"/>',
  dish: '<path d="M3 15h18M5 15a7 7 0 0 1 14 0M12 6v2M4 19h16"/>',
  bath: '<path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0"/>',
  tree: '<circle cx="12" cy="9" r="6"/><path d="M12 15v6M9 21h6"/>',
  snow: '<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10M9 4l3 2 3-2M9 20l3-2 3 2"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
};
const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;

/* ===== Page code ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const byKey = Object.fromEntries(PHOTOS.map((p) => [p.k, p]));
$$("[data-ico]").forEach((i) => { i.innerHTML = icon(i.dataset.ico); i.classList.add("ico"); });

// WhatsApp
const waLink = (text) => `https://wa.me/${SETTINGS.whatsapp}?text=${encodeURIComponent(text)}`;
$$("[data-wa]").forEach((a) => { a.href = waLink(SETTINGS.waText); a.target = "_blank"; a.rel = "noopener"; });

// Header + menu
const header = $(".header");
const waFloat = $(".wa-float");
const onScroll = () => { header.classList.toggle("scrolled", scrollY > 30);  };
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const burger = $("#burger"), nav = $("#nav");
burger.onclick = () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); document.body.classList.toggle("menu-open", o); };
$$("#nav a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); document.body.classList.remove("menu-open"); }));

// Booking form → WhatsApp
const gs = $("#guestSel");
for (let n = 1; n <= 45; n++) gs.add(new Option(`${n} אורחים`, n, false, n === 2));
const today = new Date(), iso = (d) => d.toISOString().slice(0, 10);
const inEl = $('[name="in"]'), outEl = $('[name="out"]');
inEl.min = outEl.min = iso(today);
inEl.addEventListener("change", () => { const d = new Date(inEl.value); d.setDate(d.getDate() + 1); outEl.min = iso(d); if (!outEl.value || outEl.value <= inEl.value) outEl.value = iso(d); });
const heb = (v) => v.split("-").reverse().join(".");
$("#book").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  open(waLink(`שלום, הגעתי מהאתר של The Spirit of Tzfat ואשמח לבדוק זמינות:\nמתחם: ${d.place}\nהגעה: ${heb(d.in)}\nעזיבה: ${heb(d.out)}\nאורחים: ${d.guests}`), "_blank", "noopener");
});

// Lightbox
const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let lbList = [], lbI = 0;
const lbShow = () => { const p = lbList[lbI]; lbImg.src = photo(p.k); lbImg.alt = p.alt; lbCap.textContent = `${p.alt} · ${lbI + 1}/${lbList.length}`; };
let lbBack = null;
function openLB(list, i) { lbBack = document.activeElement; lbList = list; lbI = Math.max(0, i); lbShow(); lb.hidden = false; document.body.classList.add("lb-open"); $(".lb-close").focus(); }
const closeLB = () => { lb.hidden = true; document.body.classList.remove("lb-open"); if (lbBack) lbBack.focus(); };
const step = (d) => { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); };
$(".lb-close").onclick = closeLB; $(".lb-next").onclick = () => step(1); $(".lb-prev").onclick = () => step(-1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLB(); });
addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Tab") { const f = $$("button", lb), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } if (e.key === "Escape") closeLB(); if (e.key === "ArrowLeft") step(1); if (e.key === "ArrowRight") step(-1); });
let tx = 0;
lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) step(d > 0 ? 1 : -1); });

// Anything with data-open opens that photo, in the list of its own group
$$("[data-open]").forEach((el) => {
  const p = byKey[el.dataset.open];
  const list = PHOTOS.filter((x) => x.g === p.g);
  if (el.tagName !== "BUTTON") { el.tabIndex = 0; el.setAttribute("role", "button"); el.setAttribute("aria-label", p.alt); }
  const go = () => openLB(list, list.indexOf(p));
  el.addEventListener("click", go);
  el.addEventListener("keydown", (e) => { if (el.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); go(); } });
});

// Index grid + ticker
$("#indexGrid").innerHTML = INDEX.map(([ic, h, t, pl], i) =>
  `<li><span class="ico">${icon(ic)}</span><div><h4>${h}</h4><p>${t}</p><small class="where">${pl}</small></div><span class="num">${String(i + 1).padStart(2, "0")}</span></li>`).join("");
$("#ticker").innerHTML = [...TICKER, ...TICKER].map((t) => `<span>${t}</span>`).join("");

// Explore by space
let exCur = SPACES[0];
const exImg = $("#exImg");
$("#exTabs").innerHTML = SPACES.map((s, i) => `<button role="tab" aria-selected="${!i}" data-s="${s.id}">${s.tab}</button>`).join("");
function showSpace(s, k = s.photos[0]) {
  exCur = s;
  $$("#exTabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.s === s.id));
  $("#exTitle").textContent = s.title; $("#exText").textContent = s.text;
  setEx(k);
  $("#exThumbs").innerHTML = s.photos.slice(0, 3).map((p) => `<button data-k="${p}" aria-label="${byKey[p].alt}"><img src="${thumb(p)}" alt="" loading="lazy"></button>`).join("");
  $$("#exThumbs button").forEach((b) => b.onclick = () => setEx(b.dataset.k));
}
function setEx(k) {
  exImg.classList.add("fade");
  setTimeout(() => { exImg.src = photo(k); exImg.alt = byKey[k].alt; exImg.dataset.k = k; exImg.classList.remove("fade"); }, 180);
  $$("#exThumbs button").forEach((b) => b.classList.toggle("on", b.dataset.k === k));
  setTimeout(() => $$("#exThumbs button").forEach((b) => b.classList.toggle("on", b.dataset.k === k)), 0);
}
$$("#exTabs button").forEach((b) => b.onclick = () => showSpace(SPACES.find((s) => s.id === b.dataset.s)));
$("#exPhoto").onclick = () => { const list = exCur.photos.map((k) => byKey[k]); openLB(list, exCur.photos.indexOf(exImg.dataset.k)); };
showSpace(SPACES[0]);

// Suites
function suiteCard(s) {
  const ph = PHOTOS.filter((p) => p.g === s.g && p.k !== "matat-0");
  const el = document.createElement("article");
  el.className = "suite";
  el.innerHTML = `
    <button class="suite-img" aria-label="${ph.length} תמונות של ${s.name}"><img src="${thumb(ph[0].k)}" alt="${s.name}" loading="lazy"><span>${ph.length} תמונות</span></button>
    <div class="suite-body">
      <div class="suite-top"><h3>${s.name}</h3><span class="cap">${icon("people")}${s.guests}</span></div>
      <p>${s.text}</p>
      <div class="suite-thumbs">${ph.slice(1, 4).map((p, i) => `<button data-i="${i + 1}" aria-label="${p.alt}"><img src="${thumb(p.k)}" alt="" loading="lazy"></button>`).join("")}</div>
    </div>`;
  $(".suite-img", el).onclick = () => openLB(ph, 0);
  $$(".suite-thumbs button", el).forEach((b) => b.onclick = () => openLB(ph, +b.dataset.i));
  return el;
}
function showPlace(p) {
  $$("#suiteSeg button").forEach((b) => b.setAttribute("aria-selected", b.dataset.p === p));
  $("#placeNote").textContent = PLACE_NOTE[p];
  const g = $("#suiteGrid"); g.innerHTML = "";
  SUITES[p].forEach((s) => g.append(suiteCard(s)));
}
$$("#suiteSeg button").forEach((b) => b.onclick = () => showPlace(b.dataset.p));
showPlace("villa");

// Gallery
// thumb sizes, so each photo keeps its space before it loads (no jumping columns)
const SIZES = {"courtyard-1":"720x480","courtyard-2":"720x480","courtyard-3":"720x480","courtyard-4":"540x720","dining-1":"720x480","dining-2":"720x480","dining-3":"720x480","dining-4":"720x480","dining-5":"720x480","dovev-1":"720x480","dovev-2":"720x480","dovev-3":"720x480","dovev-4":"720x480","gilboa-1":"720x480","gilboa-2":"720x480","gilboa-3":"720x480","gilboa-4":"720x480","gilboa-5":"720x480","kedma-1":"720x477","kedma-2":"720x477","kedma-3":"720x477","kedma-4":"720x477","kedma-5":"720x477","matat-0":"720x480","matat-1":"720x480","matat-2":"720x480","matat-3":"720x480","meiron-1":"720x480","meiron-2":"720x480","meiron-3":"720x480","menara-0":"720x480","menara-1":"720x480","menara-2":"720x480","menara-3":"720x480","negba-1":"720x477","negba-2":"720x477","negba-3":"720x477","netofa-1":"720x480","netofa-2":"720x480","netofa-3":"480x720","odem-1":"720x480","odem-2":"480x720","odem-3":"720x480","odem-4":"720x480","odem-5":"720x480","odem-6":"480x720","tavor-1":"720x480","tavor-2":"720x480","tavor-3":"720x480","tavor-4":"720x480","tavor-5":"480x720","tavor-6":"720x480","tavor-7":"720x480","villa-balcony-1":"720x477","villa-balcony-2":"720x540","villa-balcony-3":"720x540","villa-balcony-4":"540x720","villa-balcony-5":"540x720","villa-kitchen":"720x477","villa-living-1":"720x477","villa-living-2":"720x477","villa-living-3":"720x477","villa-lounge":"720x477","villa-view-1":"720x477","villa-view-2":"720x477","villa-view-3":"720x540","villa-welcome":"720x477","yama-1":"720x477","yama-2":"720x477","yama-3":"720x477"};
const FILTERS = {
  all: () => true,
  villa: (p) => ["villa", "kedma", "negba", "yama"].includes(p.g),
  khan: (p) => !VILLA_GROUPS.includes(p.g),
  common: (p) => p.g === "common",
  view: (p) => p.g === "view",
};
// phones show the first photos, then a "show all" button (keeps the page short)
const GAL_FIRST = 10, galSmall = matchMedia("(max-width: 640px)");
let galAll = false;
const galMore = document.createElement("button");
galMore.type = "button"; galMore.className = "btn btn-line gal-more";
$("#galGrid").after(galMore);
function renderGallery(f) {
  const list = PHOTOS.filter(FILTERS[f]), grid = $("#galGrid");
  const cut = galSmall.matches && !galAll && list.length > GAL_FIRST + 2;
  grid.innerHTML = "";
  galMore.hidden = !cut;
  galMore.textContent = `הצגת כל ${list.length} התמונות`;
  galMore.onclick = () => { galAll = true; renderGallery(f); grid.children[GAL_FIRST]?.focus({ preventScroll: true }); };
  (cut ? list.slice(0, GAL_FIRST) : list).forEach((p) => { const i = list.indexOf(p);
    const b = document.createElement("button");
    b.className = "m-item";
    const [w, h] = (SIZES[p.k] || "720x480").split("x");
    b.innerHTML = `<img src="${thumb(p.k)}" alt="${p.alt}" width="${w}" height="${h}" loading="lazy"><span>${p.alt}</span>`;
    b.onclick = () => openLB(list, i);
    grid.append(b);
  });
}
$$("#galTabs button").forEach((b) => b.onclick = () => { $$("#galTabs button").forEach((x) => x.setAttribute("aria-selected", x === b)); renderGallery(b.dataset.f); });
renderGallery("all");

// Map (Google Maps loads only after cookie consent)
let mapQ = "";
const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
const mapsAllowed = () => store.get("sot-cookies") === "all";
function loadMap() {
  const f = $("#mapFrame"), on = mapsAllowed();
  f.hidden = !on; $("#mapConsent").hidden = on;
  if (on && mapQ) f.src = `https://www.google.com/maps?q=${encodeURIComponent(mapQ)}&hl=iw&z=16&output=embed`;
}
function setMap(btn) {
  $$(".addr-btn").forEach((b) => b.classList.toggle("on", b === btn));
  const q = btn.dataset.q;
  mapQ = q; loadMap();
  $("#wazeBtn").href = `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`;
  $("#gmapsBtn").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  $("#mapTag").innerHTML = `<b>${$("b", btn).textContent}</b><small>${$("small", btn).textContent}, צפת</small>`;
}
$$(".addr-btn").forEach((b) => b.onclick = () => setMap(b));
setMap($(".addr-btn"));

// Reveal on scroll
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$(".sec-head, .about-text, .collage, .amen-big, .amen-item, .index, .explore, .bento > *, .trust > *, .trio > *, .story, .loc > *, .mapcard, .cta").forEach((el) => { el.classList.add("rv"); io.observe(el); });

/* ===== Cookies ===== */
const cc = $("#cc");
const ccSize = () => document.documentElement.style.setProperty("--cc-h", cc.hidden ? "0px" : cc.offsetHeight + 16 + "px");
const ccShow = (on) => { cc.hidden = !on; document.body.classList.toggle("cc-open", on); ccSize(); if (on) $("#ccAll").focus({ preventScroll: true }); };
const ccSet = (v) => { store.set("sot-cookies", v); ccShow(false); loadMap(); };
$("#ccAll").onclick = () => ccSet("all");
$("#ccEssential").onclick = () => ccSet("essential");
$("#ccReopen").onclick = () => ccShow(true);
$("#mapAllow").onclick = () => ccSet("all");
addEventListener("resize", ccSize);
if (!store.get("sot-cookies")) { cc.hidden = false; document.body.classList.add("cc-open"); requestAnimationFrame(ccSize); }

/* ===== Statement / privacy dialogs ===== */
$$("[data-dlg]").forEach((b) => b.addEventListener("click", () => { const d = $("#" + b.dataset.dlg); d.showModal(); $(".doc-x", d).focus(); }));
$$("dialog.doc").forEach((d) => {
  $(".doc-x", d).onclick = () => d.close();
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  $$("[data-wa]", d).forEach((a) => { a.href = waLink(SETTINGS.waText); a.target = "_blank"; a.rel = "noopener"; });
});

/* ===== Accessibility menu (saved on this device) ===== */
const html = document.documentElement, aBtn = $("#a11yBtn"), aPanel = $("#a11yPanel");
const FS = [100, 115, 130, 150];
let a11y = {}; try { a11y = JSON.parse(store.get("sot-a11y") || "{}"); } catch (e) {}
function a11yApply() {
  const fs = FS[a11y.fs || 0];
  html.style.fontSize = fs === 100 ? "" : fs + "%";
  $("#a11yFs").textContent = fs + "%";
  $$("[data-a11y]", aPanel).forEach((b) => { const on = !!a11y[b.dataset.a11y]; b.setAttribute("aria-pressed", on); html.classList.toggle("a11y-" + b.dataset.a11y, on); });
  aBtn.classList.toggle("on", Object.keys(a11y).some((k) => a11y[k]));
  store.set("sot-a11y", JSON.stringify(a11y));
}
$$("[data-fs]", aPanel).forEach((b) => b.onclick = () => { a11y.fs = Math.min(FS.length - 1, Math.max(0, (a11y.fs || 0) + +b.dataset.fs)); a11yApply(); });
$$("[data-a11y]", aPanel).forEach((b) => b.onclick = () => {
  const k = b.dataset.a11y, on = !a11y[k];
  if (on && b.dataset.group) $$(`[data-group="${b.dataset.group}"]`, aPanel).forEach((x) => { a11y[x.dataset.a11y] = false; });
  a11y[k] = on; a11yApply();
});
$("#a11yReset").onclick = () => { a11y = {}; a11yApply(); };
const a11yOpen = (on) => { aPanel.hidden = !on; aBtn.setAttribute("aria-expanded", on); if (on) $("button", aPanel).focus(); };
aBtn.onclick = () => a11yOpen(aPanel.hidden);
$("#a11yClose").onclick = () => { a11yOpen(false); aBtn.focus(); };
addEventListener("keydown", (e) => { if (e.key === "Escape" && !aPanel.hidden) { a11yOpen(false); aBtn.focus(); } });
document.addEventListener("click", (e) => { if (!aPanel.hidden && !aPanel.contains(e.target) && !aBtn.contains(e.target)) a11yOpen(false); });
$$(".a11y-link", aPanel).forEach((b) => b.addEventListener("click", () => a11yOpen(false)));
a11yApply();
