const fileInput = document.getElementById("file");
const dropzone = document.getElementById("dropzone");
const fileStatus = document.getElementById("file-status");
const messages = document.getElementById("messages");
const form = document.getElementById("form");
const question = document.getElementById("question");
const send = document.getElementById("send");

let currentFile = null;

function addMessage(text, who) {
  const p = document.createElement("p");
  p.className = `msg ${who}`;
  p.textContent = text; // textContent يحمي من حقن HTML
  messages.appendChild(p);
  messages.scrollTop = messages.scrollHeight;
  return p;
}

function setFile(file) {
  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".pdf")) {
    fileStatus.textContent = "الملف ده مش PDF. اختار ملف امتداده .pdf";
    return;
  }
  currentFile = file;
  fileStatus.textContent = `الملف: ${file.name}`;
  question.disabled = false;
  send.disabled = false;
  addMessage("الملف جاهز، اسأل سؤالك.", "bot");
  question.focus();
}

// رد تجريبي: بعدين هتستبدله بطلب fetch للـ API
async function getAnswer(text) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return `رد تجريبي على "${text}" من الملف ${currentFile.name}.`;
}

fileInput.addEventListener("change", () => setFile(fileInput.files[0]));

dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("over");
});
dropzone.addEventListener("dragleave", () => dropzone.classList.remove("over"));
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("over");
  setFile(e.dataTransfer.files[0]);
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = question.value.trim();
  if (!text || send.disabled) return;

  addMessage(text, "user");
  question.value = "";
  send.disabled = true;
  const pending = addMessage("بفكر...", "bot");
  pending.textContent = await getAnswer(text);
  send.disabled = false;
});
