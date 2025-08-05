if (!window.__elementInspectorInjected) {
  window.__elementInspectorInjected = true;

  let highlightBox = document.createElement('div');
  highlightBox.className = '__highlight-box';
  document.body.appendChild(highlightBox);

  let enabled = true;

  function updateHighlight(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    highlightBox.style.top = `${rect.top + window.scrollY}px`;
    highlightBox.style.left = `${rect.left + window.scrollX}px`;
    highlightBox.style.width = `${rect.width}px`;
    highlightBox.style.height = `${rect.height}px`;
  }

  function onMouseMove(e) {
    if (enabled) updateHighlight(e.target);
  }

  function onClick(e) {
    if (!enabled) return;
    e.preventDefault();
    e.stopPropagation();

    const style = window.getComputedStyle(e.target);
    const styleObj = {};
    for (let prop of style) {
      styleObj[prop] = style.getPropertyValue(prop);
    }

    chrome.runtime.sendMessage({ type: "SHOW_COMPUTED_STYLE", style: styleObj });
  }

  // Attach listeners
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('click', onClick, true);

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "CLOSE_EXTENSION") {
      enabled = false;
      highlightBox.remove();
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('click', onClick, true);
      window.__elementInspectorInjected = false;
    }

    if (msg.type === "GET_CUSTOM_PROPS") {
      const props = new Set();
      for (let sheet of document.styleSheets) {
        try {
          for (let rule of sheet.cssRules) {
            if (rule.style) {
              for (let i = 0; i < rule.style.length; i++) {
                const name = rule.style[i];
                if (name.startsWith("--")) props.add(name);
              }
            }
          }
        } catch (_) {}
      }
      chrome.runtime.sendMessage({ type: "SHOW_CUSTOM_PROPS", props: Array.from(props) });
    }
  });
}
