# Pinterest Organizer

A browser extension and website to automatically save and organize your Pinterest pins.

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Server
```bash
npm start
```
The website will be available at http://localhost:3000

### 3. Install the Browser Extension

**For Chrome:**
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `extension` folder from this project
5. The extension icon should appear in your toolbar

**For Firefox:**
1. Open Firefox and go to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select the `manifest.json` file from the `extension` folder

**Note:** The extension is pre-configured to use `http://localhost:3000` - no setup needed!

## How to Use

1. Make sure the server is running (`npm start`)
2. Go to Pinterest.com
3. Browse and save pins as you normally would
4. The extension will automatically capture saved pins and send them to your website
5. Open http://localhost:3000 to see your organized collection

## Features

- Automatically captures pins when you save them on Pinterest
- Displays pins in a clean grid layout
- View pins on Pinterest with one click
- Delete pins you don't want
- Auto-refreshes to show new pins

## Notes

- Pins are stored in `server/pins.json` (you can upgrade to a database later)
- The extension needs to be configured with your backend URL
- Make sure the server is running when using the extension
