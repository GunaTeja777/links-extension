const DEFAULTS = [
  { id: "github",    name: "GitHub",    url: "https://github.com/" },
  { id: "linkedin",  name: "LinkedIn",  url: "https://www.linkedin.com/in/" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/" },
  { id: "twitter",   name: "X (Twitter)", url: "https://x.com/" }
];
const COLORS = { github:"#333", linkedin:"#0a66c2", instagram:"#d6249f", twitter:"#111", x:"#111", website:"#7c5cff", youtube:"#ff0000", facebook:"#1877f2", leetcode:"#f89f1b", telegram:"#229ed9" };

const $ = id => document.getElementById(id);
let links = [], editingId = null;

const store = chrome.storage.sync;
async function load() {
  const d = await store.get("links");
  const savedLinks = d.links || DEFAULTS;
  links = savedLinks.filter(l =>
    l.id !== "website" && l.url !== "https://gunateja.me"
  );
  if (!d.links || links.length !== savedLinks.length) await save();
  render();
}
const save = () => store.set({ links });

function colorFor(l) {
  const key = Object.keys(COLORS).find(k => (l.name + l.url).toLowerCase().includes(k));
  return COLORS[key] || "#4f46e5";
}
function toast(msg = "Copied!") {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1200);
}
async function copy(text) { await navigator.clipboard.writeText(text); toast(); }

function render() {
  const q = $("search").value.toLowerCase();
  const list = $("list"); list.innerHTML = "";
  const shown = links.filter(l => (l.name + l.url).toLowerCase().includes(q));
  if (!shown.length) list.innerHTML = '<div class="empty">No links found. Click + to add one.</div>';
  shown.forEach(l => {
    const el = document.createElement("div"); el.className = "item";
    el.innerHTML = `
      <div class="badge" style="background:${colorFor(l)}">${l.name[0].toUpperCase()}</div>
      <div class="info"><b></b><span></span></div>
      <div class="actions">
        <button class="copy" title="Copy">Copy</button>
        <button class="open" title="Open">↗</button>
        <button class="edit" title="Edit">✎</button>
        <button class="del" title="Delete">✕</button>
      </div>`;
    el.querySelector("b").textContent = l.name;
    el.querySelector("span").textContent = l.url;
    el.querySelector(".copy").onclick = () => copy(l.url);
    el.querySelector(".open").onclick = () => chrome.tabs.create({ url: l.url });
    el.querySelector(".edit").onclick = () => openEditor(l);
    el.querySelector(".del").onclick = async () => {
      links = links.filter(x => x.id !== l.id); await save(); render();
    };
    list.appendChild(el);
  });
}

function openEditor(l) {
  editingId = l ? l.id : null;
  $("editorTitle").textContent = l ? "Edit link" : "Add link";
  $("fName").value = l ? l.name : "";
  $("fUrl").value = l ? l.url : "https://";
  $("editor").classList.remove("hidden");
  $("fName").focus();
}
$("addBtn").onclick = () => openEditor(null);
$("cancelBtn").onclick = () => $("editor").classList.add("hidden");
$("editor").onsubmit = async e => {
  e.preventDefault();
  const name = $("fName").value.trim(), url = $("fUrl").value.trim();
  if (editingId) links = links.map(l => l.id === editingId ? { ...l, name, url } : l);
  else links.push({ id: Date.now().toString(), name, url });
  await save(); $("editor").classList.add("hidden"); render();
};
$("search").oninput = render;
$("copyAll").onclick = () => copy(links.map(l => `${l.name}: ${l.url}`).join("\n"));
$("exportBtn").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(links, null, 2)], { type: "application/json" }));
  a.download = "my-links.json"; a.click();
};
$("importBtn").onclick = () => $("importFile").click();
$("importFile").onchange = async e => {
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (Array.isArray(data)) { links = data; await save(); render(); toast("Imported!"); }
  } catch { toast("Invalid file"); }
};
load();
