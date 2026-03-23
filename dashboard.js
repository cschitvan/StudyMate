const notesInput = document.querySelector(".notes-input");
const summaryBtn = document.querySelector(".btn-summary");
const questionsBtn = document.querySelector(".btn-questions");

const outputBox = document.getElementById("output-box");
const outputTitle = document.getElementById("output-title");
const outputContent = document.getElementById("output-content");

function getNotes() {
  const text = notesInput.value.trim();
  if (!text) {
    alert("Paste some notes first.");
    return null;
  }
  return text;
}

async function callAPI(endpoint, text) {
  const res = await fetch(`http://localhost:3000/api/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  if (!res.ok) throw new Error("API failed");
  return res.json();
}

summaryBtn.addEventListener("click", async () => {
  const text = getNotes();
  if (!text) return;

  outputTitle.textContent = "Summary";
  outputContent.innerHTML = "⏳ Generating summary...";
  outputBox.hidden = false;

  try {
    const data = await callAPI("summary", text);
    outputContent.textContent = data.output;
  } catch {
    outputContent.textContent = "❌ Failed to generate summary.";
  }
});

questionsBtn.addEventListener("click", async () => {
  const text = getNotes();
  if (!text) return;

  outputTitle.textContent = "Important Questions";
  outputContent.innerHTML = "⏳ Generating questions...";
  outputBox.hidden = false;

  try {
    const data = await callAPI("questions", text);
    outputContent.textContent = data.output;
  } catch {
    outputContent.textContent = "❌ Failed to generate questions.";
  }
});
