document.getElementById('get-custom-props').addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: "GET_CUSTOM_PROPS" });
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "SHOW_CUSTOM_PROPS") {
    const aliasInput = document.getElementById('alias-input').value;
    let aliasMap = {};

    try {
      aliasMap = aliasInput ? JSON.parse(aliasInput) : {};
    } catch {
      // Invalid JSON; ignore and just show raw variables
      aliasMap = {};
    }

    // Map variables to alias if available and truthy, otherwise keep variable name
    const mappedProps = msg.props.map(prop => {
      return aliasMap[prop] ? aliasMap[prop] : prop;
    });

    document.getElementById('output').textContent = JSON.stringify(mappedProps, null, 2);
  }

  if (msg.type === "SHOW_COMPUTED_STYLE") {
    document.getElementById('output').textContent = JSON.stringify(msg.style, null, 2);
  }
});
