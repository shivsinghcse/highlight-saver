chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "saveHighlight") {
    chrome.storage.local.get({ highlights: [] }, (data) => {
      const updated = [...data.highlights];

      // Prevent duplicates
      if (!updated.includes(msg.text)) {
        updated.push(msg.text);
      }

      chrome.storage.local.set({ highlights: updated }, () => {
        console.log("Highlight saved:", msg.text);
        sendResponse({ status: "ok", highlights: updated });
      });
    });

    return true; // Keep async
  }
});
