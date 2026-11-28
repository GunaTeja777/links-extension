# Guna Teja Links

A lightweight Chromium browser extension for keeping Guna Teja's important website, social, and professional links in one convenient popup.

## Features

- Search saved links by name or URL
- Copy a link or copy all links at once
- Open links in a new browser tab
- Add, edit, and delete custom links
- Automatically sync saved links with the signed-in browser profile
- Export links to JSON for backup
- Import previously exported JSON data
- Responsive dark-themed popup interface

## Default Links

The extension includes these starter entries:

- Website: `https://gunateja.me`
- GitHub
- LinkedIn
- Instagram
- X (Twitter)

Replace the placeholder profile roots with the profile URLs you want to use.

## Installation

The extension can be installed manually in Chrome, Microsoft Edge, Brave, and other Chromium-based browsers.

1. Download or clone this repository.
2. Open the browser's extensions page:
   - Chrome or Brave: `chrome://extensions`
   - Microsoft Edge: `edge://extensions`
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose the `gunateja-links` folder.
6. Pin **Guna Teja Links** to the toolbar from the browser's Extensions menu.

After installation, click the extension icon to open the popup.

## Usage

### Add a link

1. Click the **+** button.
2. Enter a display name, such as `GitHub`.
3. Enter the complete URL, including `https://`.
4. Click **Save**.

### Edit or delete a link

- Click **✎** to update a link.
- Click **✕** to remove a link.

### Copy or open a link

- Click **Copy** to copy a link to the clipboard.
- Click **↗** to open the link in a new tab.
- Click **Copy all** to copy all saved links as a name-and-URL list.

### Search

Type in the search field to filter links by name or URL.

### Backup and restore

- **Export** downloads all saved links as `my-links.json`.
- **Import** loads a valid JSON array from a backup file.

Example exported entry:

```json
[
  {
    "id": "website",
    "name": "Website",
    "url": "https://gunateja.me"
  }
]
```

## Data and Privacy

Saved links are stored using `chrome.storage.sync`. When browser sync is enabled, supported browsers may sync the data across devices signed in to the same browser profile.

The extension does not use a remote database or analytics service. It does not collect or transmit personal information outside the browser's built-in storage and synchronization mechanisms.

## Development

The extension is built with plain HTML, CSS, and JavaScript:

```text
gunateja-links/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── README.md
└── icons/
```

After changing source files, open the browser's extensions page and click **Reload** for **Guna Teja Links**.

## Troubleshooting

### The extension does not appear

Make sure Developer mode is enabled and that the selected folder contains `manifest.json`.

### Changes are not visible

Return to the extensions page and reload the extension, then reopen the popup.

### An import fails

Confirm that the file:

- Uses `.json` format
- Contains a JSON array
- Includes valid link objects

### Links do not sync

Verify that browser sync is enabled and that you are signed in to the same browser profile on each device.
