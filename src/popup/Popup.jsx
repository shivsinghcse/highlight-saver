import React, { useEffect, useState } from "react";
import "./popup.css";

const Popup = () => {
  const [highlights, setHighlights] = useState([]);

  useEffect(() => {
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.get({ highlights: [] }, (data) => {
        setHighlights(data.highlights);
      });
    }
  }, []);

  const deleteHighlight = (index) => {
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.get({ highlights: [] }, (data) => {
        let updated = [...data.highlights];
        updated.splice(index, 1);
        chrome.storage.local.set({ highlights: updated }, () => {
          setHighlights(updated);
        });
      });
    }
  };

  return (
    <div className="popup-container">
      <h3>Saved Highlights</h3>
      {highlights.length === 0 ? (
        <p>No highlights saved yet.</p>
      ) : (
        highlights.map((text, i) => (
          <div key={i} className="highlight-item">
            <span>{text}</span>
            <button onClick={() => deleteHighlight(i)}>❌</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Popup;
