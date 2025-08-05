let popupWindowId = null;
let activeTabId = null;

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;
  activeTabId = tab.id;

  // Inject highlighter
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["inject-highlighter.js"]
  });

  // Open popup window
  chrome.windows.create({
    url: chrome.runtime.getURL("panel.html"),
    type: "popup",
    width: 400,
    height: 600
  }, (win) => {
    popupWindowId = win.id;
  });
});

// Close extension when popup closes
chrome.windows.onRemoved.addListener((closedWindowId) => {
  if (closedWindowId === popupWindowId && activeTabId) {
    chrome.tabs.sendMessage(activeTabId, { type: "CLOSE_EXTENSION" });
    popupWindowId = null;
    activeTabId = null;
  }
});

// Relay messages from popup to content script
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "GET_CUSTOM_PROPS" && activeTabId) {
    chrome.tabs.sendMessage(activeTabId, { type: "GET_CUSTOM_PROPS" });
  }
  sendResponse();
});
