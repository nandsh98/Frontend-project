// APPLICATION LOGIC: navigation, selection, results, save, download.

const $ = id => document.getElementById(id);   // short helper: $("rooms") = getElementById("rooms")
let selectedRoom = "";
let selectedTheme = "";
let currentDesign = null;                       // the design shown on the Results page

/* ---------- 1. Navigation: show only one page at a time ---------- */
function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  $(name).classList.add("active");
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.dataset.page === name));
  window.scrollTo(0, 0);
  if (name === "saved") renderSaved();
}

// Every link/button with data-page="..." changes the page
document.querySelectorAll("[data-page]").forEach(el => {
  el.addEventListener("click", e => {
    e.preventDefault();
    if (el.dataset.page === "generate") resetSelection();   // "Start New Design" = reset
    showPage(el.dataset.page);
  });
});

// Splash screen disappears after 1.8 seconds
setTimeout(() => $("splash").classList.add("hide"), 1800);

/* ---------- 2. Notification (toast) ---------- */
function toast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- 3. Generate page: room + theme selection ---------- */
function mark(box, button) {               // highlight only the clicked option
  box.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
  button.classList.add("selected");
}

function buildOptions() {
  Object.keys(rooms).forEach(name => {     // one button per room
    const b = document.createElement("button");
    b.className = "option";
    b.innerHTML = `<span class="ico">${rooms[name].icon}</span>${name}`;
    b.onclick = () => { selectedRoom = name; mark($("rooms"), b); updateGenerate(); };
    $("rooms").appendChild(b);
  });
  Object.keys(themes).forEach(name => {    // one button per theme (with a mini palette)
    const dots = themes[name].palette.map(c => `<i style="background:${c}"></i>`).join("");
    const b = document.createElement("button");
    b.className = "option";
    b.innerHTML = `<span class="dots">${dots}</span>${name}`;
    b.onclick = () => { selectedTheme = name; mark($("themes"), b); updateGenerate(); };
    $("themes").appendChild(b);
  });
}

function updateGenerate() {                // Generate button works only when both are selected
  const ready = selectedRoom && selectedTheme;
  $("generateBtn").disabled = !ready;
  $("hint").textContent = ready
    ? "Selected: " + selectedRoom + " + " + selectedTheme
    : "Please select both a room type and a theme to continue.";
}

function resetSelection() {
  selectedRoom = "";
  selectedTheme = "";
  document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
  updateGenerate();
}

$("generateBtn").onclick = () => {
  $("loader").classList.add("show");       // show loading indicator
  setTimeout(() => {                       // after 1.2 s (less than 2 s) show the result
    $("loader").classList.remove("show");
    showResults(getDesign(selectedRoom, selectedTheme));
  }, 1200);
};

/* ---------- 4. Results page ---------- */
function fillList(id, items) {
  $(id).innerHTML = items.map(x => `<li>${x}</li>`).join("");
}

function showResults(d) {
  currentDesign = d;
  $("rTitle").textContent = d.room + " · " + d.theme;
  $("rMood").textContent = themes[d.theme].mood;
  $("preview").innerHTML = drawRoom(d.room, d.palette);
  $("palette").innerHTML = d.palette.map(c => `<div class="swatch"><span style="background:${c}"></span>${c}</div>`).join("");
  fillList("furniture", d.furniture);
  fillList("decor", d.decor);
  fillList("lighting", d.lighting);
  $("tip").textContent = "💡 Tip: " + d.tip;
  $("saveBtn").textContent = isSaved(d) ? "♥ Saved" : "♡ Save Design";
  showPage("results");
}

/* ---------- 5. Save designs using LocalStorage ---------- */
function getSaved() {
  try { return JSON.parse(localStorage.getItem("savedDesigns")) || []; }
  catch (e) { return []; }
}
function setSaved(list) {
  localStorage.setItem("savedDesigns", JSON.stringify(list));
}
function isSaved(d) {
  return getSaved().some(s => s.room === d.room && s.theme === d.theme);
}

$("saveBtn").onclick = () => {
  if (isSaved(currentDesign)) { toast("This design is already saved"); return; }
  const list = getSaved();
  list.push({ ...currentDesign, savedOn: new Date().toLocaleDateString() });
  setSaved(list);
  $("saveBtn").textContent = "♥ Saved";
  toast("Design saved to favorites ♥");
};

/* ---------- 6. Saved Designs page: view / delete ---------- */
function renderSaved() {
  const list = getSaved();
  $("savedList").innerHTML = list.length ? "" : `<p class="empty">No saved designs yet. Generate a design and click Save!</p>`;
  list.forEach((d, i) => {
    const card = document.createElement("div");
    card.className = "card saved-card";
    card.innerHTML = `<div class="thumb">${drawRoom(d.room, d.palette)}</div>
      <h3>${d.room} · ${d.theme}</h3><small class="muted">Saved on ${d.savedOn}</small>
      <div class="row"><button class="btn small">View</button><button class="btn small outline">Delete</button></div>`;
    const [viewBtn, deleteBtn] = card.querySelectorAll("button");
    viewBtn.onclick = () => showResults(d);
    deleteBtn.onclick = () => {
      if (confirm("Remove this design from favorites?")) {   // Delete design? YES / NO
        list.splice(i, 1);
        setSaved(list);
        renderSaved();
        toast("Design removed");
      }
    };
    $("savedList").appendChild(card);
  });
}

/* ---------- 7. Download as PNG / PDF (html2canvas + jsPDF) ---------- */
function capture(done) {
  if (typeof html2canvas === "undefined") { toast("Download needs internet (library not loaded)"); return; }
  html2canvas($("summary"), { scale: 2, backgroundColor: "#FFFFFF", scrollY: -window.scrollY }).then(done);
}
function fileName() {
  return (currentDesign.room + "-" + currentDesign.theme).replace(/\W+/g, "-");
}

$("pngBtn").onclick = () => capture(canvas => {
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = fileName() + ".png";
  a.click();
  toast("PNG downloaded ✓");
});

$("pdfBtn").onclick = () => capture(canvas => {
  const pdf = new window.jspdf.jsPDF("p", "mm", "a4");     // A4 = 210 x 297 mm
  let w = 190, h = canvas.height * w / canvas.width;       // keep the image proportions
  if (h > 277) { h = 277; w = canvas.width * h / canvas.height; }
  pdf.addImage(canvas.toDataURL("image/png"), "PNG", 10, 10, w, h);
  pdf.save(fileName() + ".pdf");
  toast("PDF downloaded ✓");
});

/* ---------- Start ---------- */
buildOptions();
updateGenerate();
