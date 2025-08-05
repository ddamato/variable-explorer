document.getElementById('get-custom-props').addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: "GET_CUSTOM_PROPS" });
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "SHOW_CUSTOM_PROPS") {
    document.getElementById('output').textContent = JSON.stringify(msg.props, null, 2);
  }
  if (msg.type === "SHOW_COMPUTED_STYLE") {
    document.getElementById('output').textContent = JSON.stringify(msg.style, null, 2);
  }
});
