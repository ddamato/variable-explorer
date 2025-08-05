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

document.addEventListener('mousemove', (e) => {
  if (!enabled) return;
  updateHighlight(e.target);
});

document.addEventListener('click', (e) => {
  if (!enabled) return;
  e.preventDefault();
  e.stopPropagation();
  const style = window.getComputedStyle(e.target);
  const styleObj = {};
  for (let prop of style) {
    styleObj[prop] = style.getPropertyValue(prop);
  }
  window.postMessage({ type: 'SHOW_COMPUTED_STYLE', style: styleObj }, '*');
}, true);

window.addEventListener('message', (event) => {
  if (event.data.type === 'CLOSE_EXTENSION') {
    enabled = false;
    highlightBox.remove();
    document.getElementById('extension-panel')?.remove();
  }
  if (event.data.type === 'GET_CUSTOM_PROPS') {
    const props = new Set();
    for (let sheet of document.styleSheets) {
      try {
        for (let rule of sheet.cssRules) {
          if (rule.style) {
            for (let i = 0; i < rule.style.length; i++) {
              const name = rule.style[i];
              if (name.startsWith('--')) {
                props.add(name);
              }
            }
          }
        }
      } catch (err) {
        // Ignore cross-origin stylesheets
      }
    }
    window.postMessage({ type: 'SHOW_CUSTOM_PROPS', props: Array.from(props) }, '*');
  }
});
