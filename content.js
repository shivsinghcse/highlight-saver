console.log("Highlight Saver content script injected!");

function showPopup(text, rect) {
  // Remove any old popup
  const old = document.querySelector(".highlight-popup");
  if (old) old.remove();

  // Create popup
  const popup = document.createElement("div");
  popup.innerText = "💾 Save Highlight?";
  popup.className = "highlight-popup";

  Object.assign(popup.style, {
    position: "absolute",
    top: `${rect.top + window.scrollY - 40}px`,
    left: `${rect.left + window.scrollX}px`,
    background: "#ffeb3b",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "1px solid #333",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    zIndex: "999999",
  });

  document.body.appendChild(popup);

  // Prevent closing when clicking on popup
  popup.addEventListener("mousedown", (e) => e.stopPropagation());

  // Click to save
  popup.onclick = () => {
    console.log("Saving highlight:", text);
    if (typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
      chrome.runtime.sendMessage({ action: "saveHighlight", text });
    }
    popup.innerText = "✅ Saved!";
    setTimeout(() => popup.remove(), 1000);
  };

  // Close when clicking outside
  const close = (e) => {
    if (!popup.contains(e.target)) {
      popup.remove();
      document.removeEventListener("mousedown", close);
    }
  };
  setTimeout(() => {
    document.addEventListener("mousedown", close);
  }, 100);
}

document.addEventListener("mouseup", () => {
  const selection = window.getSelection();
  const text = selection.toString().trim();
  if (text.length > 0) {
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    showPopup(text, rect);
  }
});
