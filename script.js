// ===== محتوى الكتب: عدّلي هنا الكلام والصور =====
// المفتاح هو اسم الكتاب كيف ما هو في الرفوف تحت
// كل { } صفحة: heading عنوان، text كلام، image صورة (اختيارية)
const bookPages = {
  "الميكانيكا المتوسطة": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "المدخل لطرق التدريس": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
  "توبولوجيا الاعداد": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "ABSTRACT ALGEBRA": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "الميكانيكا الهندسية": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "الدوال الخاصة": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "الرياضة ٢": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "جبر المصفوفات": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "الرياضة ١": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "جبر المجرد": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "علم الرياضيات": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "الرياضة الجزء الثاني": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "الرياضة الجزء الاول": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "مبادئ الرياضيات": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "مبادئ الرياضيات (١)": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "الاحصاء": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "المعادلات التفاضلية التطبيقية": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "متغيرات عشوائية": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "الجبر المجرد": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "تحليل حقيقي": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "MATHEMATICAL": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "Measurement & Instrumentation": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "Modern Trigonometry Analysis and Applications": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "TECHNICAL MATHEMATICS WITH CALCULUS": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "NUMERICAL METHODS": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
    "الاساسيات في علم الرياضيات": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
  
    "كتاب الرياضيات": [
    { heading: "مقدمة", text: "اكتبي هنا الكلام.\nوهذا سطر ثاني." },
    { heading: "الفصل الأول", text: "كلام تحت الصورة", image: "page1.jpg" },
    { heading: "الفصل الثاني", text: "صفحة ثالثة" },
  ],
};

// ملف PDF لكل كتاب (يفتح بالضغطة المطولة على الكتاب المفتوح)
const bookPdfs = {
  "الميكانيكا المتوسطة": "mechanics.pdf",
  "المدخل لطرق التدريس": "teaching.pdf",
  " الرياضة ٢": "https://drive.google.com/file/d/1lLcdUJW3GU_A67BJViFBZg9vaf1yQhXZ/view?usp=drivesdk",
};

// الكتب اللي ما عندهاش محتوى فوق
const defaultPages = [{ heading: "قريباً", text: "محتوى هذا الكتاب لم يُضف بعد." }];

// عدّلي هنا أسماء الكتب ودرجات الألوان
const shelves = [
[
{ title: "الميكانيكا المتوسطة", color: "#c9aa6b", text: "#2c2214", cover: "Untitled223.jpg" },
{ title: "المدخل لطرق التدريس", color: "#6f8d9c", text: "#2c2214", cover: "Untitled222.jpg" },
{ title: "توبولوجيا الاعداد", color: "#4e7d65", text: "#ffff00", cover: "Untitled221.jpg" },
{ title: "ABSTRACT ALGEBRA", color: "#F3E2C5", text: "#2c2214", cover: "Untitled301_20261224170047.jpg" },
{ title: " الميكانيكا الهندسية", color: "#8c2f2b", text: "#ffffff", cover: "Untitled301_20261224172016.jpg" },
],
[
{ title: " الدوال الخاصة", color: "#1B636A", text: "#ffffff", cover: "https://raw.githubusercontent.com/MathZawiaMaktaba/Maktabaty/refs/heads/main/1798116946749.jpg" },
{ title: "الرياضة ٢", color: "#E5C38A", text: "#2b1d12", cover: "1798117988921.jpg" },
{ title: "جبر المصفوفات", color: "#4A7FB0", text: "#222222", cover: "Screenshot_20261224_153746_Chrome.png" },
{ title: "الرياضة ١", color: "#EBDDB4", text: "#ffffff", cover: "Untitled301_20261224213406.jpg" },
{ title: "جبر المجرد", color: "#4A7FB0", text: "#222222", cover: "Untitled301_20261224154113.jpg" },
],
[
{ title: "علم الرياضيات", color: "#EEEDE9", text: "#1b1b1b", cover: "Untitled301_20261224214033.jpg" },
{ title: "الرياضة الجزء الثاني", color: "#E6D29C", text: "#ffffff", cover: "Untitled301_20261224214012.jpg" },
{ title: "الرياضة الجزء الاول", color: "#EDDFBA", text: "#ffffff", cover: "Untitled301_20261224213955.jpg" },
{ title: "مبادئ الرياضيات", color: "#000105", text: "#f4f4f6", cover: "Untitled301_20261224213936.jpg" },
{ title: "مبادئ الرياضيات (١)", color: "#60417A", text: "#ffffff", cover: "Untitled301_20261224213917.jpg" }
],
[
{ title: "الاحصاء", color: "#E3E3E3", text: "#ffffff", cover: "Untitled301_20261224213657.jpg" },
{ title: "المعادلات التفاضلية التطبيقية", color: "#8F8C80", text: "#ffffff", cover: "Untitled301_20261224213841.jpg" },
{ title: "متغيرات عشوائية", color: "#DBCFD1", text: "#111111", cover: "Untitled301_20261224213815.jpg" },
{ title: "الجبر المجرد", color: "#1874B7", text: "#ffffff", cover: "Untitled301_20261224213750.jpg" },
{ title: "تحليل حقيقي ", color: "#BE1D25", text: "#ffffff", cover: "Untitled301_20261224213900.jpg" }
],
[
{ title: "MATHEMATICAL", color: "#9FA5BD", text: "#1b1b1b", cover: "Untitled301_20261224213625.jpg" },
{ title: "Measurement & Instrumentation", color: "#9F0C26", text: "#ffffff", cover: "Untitled301_20261224213604.jpg" },
{ title: "Modern Trigonometry Analysis and Applications", color: "#0B0100", text: "#ffffff", cover: "Untitled301_20261224213545.jpg" },
{ title: "TECHNICAL MATHEMATICS WITH CALCULUS", color: "#7B96BE", text: "#f4f4f6", cover: "Untitled301_20261224213519.jpg" },
{ title: "NUMERICAL METHODS", color: "#F7F9F6", text: "#ffffff", cover: "Untitled301_20261224213723.jpg" }
],
[
{ title: "الاساسيات في علم الرياضيات", color: "#0770A9", text: "#1b1b1b", cover: "Untitled301_20261224213452.jpg" },
{ title: "كتاب الرياضيات", color: "#BA9165", text: "#ffffff", cover: "Untitled301_20261224213425.jpg" }
],
];

const library = document.getElementById("library");
const reader = document.getElementById("reader");
const openBook = document.getElementById("openBook");
const hint = document.getElementById("hint");
let page = 0;
let activeSlot = null;
let currentPdf;

shelves.forEach((books) => {
  const shelf = document.createElement("section");
  shelf.className = "shelf";
  const track = document.createElement("div");
  track.className = "track";

  books.forEach((book) => {
    const slot = document.createElement("div");
    slot.className = "slot";
    slot.innerHTML = `
      <div class="book-3d">
        <div class="face front" style="background-color:${book.color};">
          ${book.cover ? `<img class="cover" src="${book.cover}" alt="">` : ""}
        </div>
        <div class="face back"></div>
        <div class="face spine" style="background:${book.color}; color:${book.text};">
          <span class="spine-text">${book.title}</span>
        </div>
        <div class="face pages"></div>
      </div>`;

    slot.addEventListener("click", () => {
      // النقرة الأولى تسحب الكتاب، والثانية تفتحه
      if (slot.classList.contains("active")) return openReader(book, slot);
      document.querySelectorAll(".slot.active").forEach((el) => el.classList.remove("active"));
      slot.classList.add("active");
    });
    track.appendChild(slot);
  });

  const ledge = document.createElement("div");
  ledge.className = "ledge";
  shelf.append(track, ledge);
  library.appendChild(shelf);
});

function add(parent, tag, props) {
  const el = Object.assign(document.createElement(tag), props);
  parent.appendChild(el);
  return el;
}

function fillSide(side, data) {
  if (!data) return;
  if (data.cover !== undefined) {
    side.style.background = data.color;
    if (data.cover) { side.classList.add("cover-side"); add(side, "img", { src: data.cover, alt: data.title }); }
    else add(side, "h3", { textContent: data.title });
    return;
  }
  if (data.image) add(side, "img", { src: data.image, alt: data.heading || "" });
  add(side, "h3", { textContent: data.heading || "" });
  add(side, "p", { textContent: data.text || "" });
}

function openReader(book, slot) {
  activeSlot = slot;
  const sides = [book, ...(bookPages[book.title.trim()] || defaultPages)];
  openBook.innerHTML = "";
  for (let i = 0; i < sides.length; i += 2) {
    const leaf = add(openBook, "div", { className: "leaf" });
    const front = add(leaf, "div", { className: "side" });
    const behind = add(leaf, "div", { className: "side behind" });
    fillSide(front, sides[i]);
    fillSide(behind, sides[i + 1]);
  }
  currentPdf = bookPdfs[book.title.trim()];
  hint.textContent = "اسحب الورقة لتقلبها، واضغط مطولاً لفتح PDF";
  turn(0);
  reader.classList.add("show");
  setTimeout(() => turn(1), 500); // الغلاف ينفتح بروحه
}

function turn(n) {
  const leaves = [...openBook.children];
  page = Math.max(0, Math.min(n, leaves.length));
  leaves.forEach((leaf, i) => {
    leaf.classList.toggle("flipped", i < page);
    leaf.style.zIndex = i < page ? i : leaves.length - i;
  });
  openBook.classList.toggle("opened", page > 0);
}

function closeReader() {
  reader.classList.remove("show");
  if (activeSlot) activeSlot.classList.remove("active");
}

// ===== سحب الورقة والضغطة المطولة =====
let drag = null;

openBook.addEventListener("pointerdown", (e) => {
  if (e.button !== 0) return;
  openBook.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, moved: false, long: false, leaf: null, progress: 0, dir: 0 };
  drag.timer = setTimeout(() => { drag.long = true; openBook.classList.add("holding"); }, 600);
});

openBook.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (!drag.moved) {
    if (Math.hypot(dx, e.clientY - drag.y) < 10) return;
    drag.moved = true;
    clearTimeout(drag.timer);
    openBook.classList.remove("holding");
    // السحب لليمين يقلب للأمام، ولليسار يرجع (كتاب عربي)
    drag.dir = dx > 0 ? 1 : -1;
    drag.leaf = openBook.children[drag.dir > 0 ? page : page - 1];
    if (drag.leaf) { drag.leaf.style.transition = "none"; drag.leaf.style.zIndex = 99; }
  }
  if (!drag.leaf) return;
  drag.progress = Math.max(0, Math.min(1, (dx * drag.dir) / (openBook.offsetWidth * 1.6)));
  const angle = drag.dir > 0 ? 180 * drag.progress : 180 * (1 - drag.progress);
  drag.leaf.style.transform = `rotateY(${angle}deg)`;
});

function endDrag(cancelled) {
  if (!drag) return;
  const d = drag;
  drag = null;
  clearTimeout(d.timer);
  openBook.classList.remove("holding");
  if (d.leaf) {
    d.leaf.style.transition = "";
    d.leaf.style.transform = "";
    turn(!cancelled && d.progress > 0.25 ? page + d.dir : page);
  } else if (!cancelled && d.long && !d.moved) {
    if (!currentPdf) hint.textContent = "ما فيش ملف PDF لهذا الكتاب لسه";
    else if (!window.open(currentPdf, "_blank")) location.href = currentPdf;
  }
}
openBook.addEventListener("pointerup", () => endDrag(false));
openBook.addEventListener("pointercancel", () => endDrag(true));
openBook.addEventListener("contextmenu", (e) => e.preventDefault());

// النقر على الخلفية الغامقة يرجّع الكتاب للرف
reader.addEventListener("click", (e) => { if (e.target === reader) closeReader(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeReader(); });
