# Chrome CSS Variable Inspector

## Overview
The Chrome CSS Variable Inspector is a Chrome extension that allows users to inspect elements on a webpage and manage CSS variables. Users can provide a list of CSS variables to identify, view their values at specific elements, and edit those values directly from the extension's popup UI.

## Features
- Inspect elements on the current webpage.
- Identify and display CSS variables.
- Edit CSS variable values from the popup interface.
- User-friendly interface for managing CSS variables.

## Project Structure
```
chrome-css-variable-inspector
├── src
│   ├── background.js         # Background script for managing extension lifecycle
│   ├── content.js           # Content script for inspecting elements and CSS variables
│   ├── popup
│   │   ├── popup.html       # HTML structure for the popup UI
│   │   ├── popup.js         # JavaScript logic for the popup UI
│   │   └── popup.css        # Styles for the popup UI
│   └── manifest.json        # Configuration file for the Chrome extension
└── README.md                # Documentation for the project
```

## Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/chrome-css-variable-inspector.git
   ```
2. Navigate to the project directory:
   ```
   cd chrome-css-variable-inspector
   ```
3. Open Chrome and go to `chrome://extensions/`.
4. Enable "Developer mode" in the top right corner.
5. Click on "Load unpacked" and select the `src` directory of the project.

## Usage
1. Click on the extension icon in the Chrome toolbar to open the popup.
2. Enter the CSS variables you want to inspect in the input field.
3. Click the "Inspect" button to view the values of the specified CSS variables on the current webpage.
4. Edit the values directly in the popup to see changes reflected on the page.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.