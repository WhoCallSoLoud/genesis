# Genesis in 29 days

A static site (plain HTML/CSS/JS, no build step). Host it with GitHub Pages: Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

## Host sheet
The site can take its words from a Google Sheet, so the host edits cells and everyone sees the change on their next load.

1. Upload `Genesis host sheet.xlsx` (kept out of this repo) to Google Drive, open it, and choose File, Save as Google Sheets.
2. In the new sheet: Share, General access, Anyone with the link, Viewer.
3. Paste its link into `config.js` between the quotes and commit.

Keep the tab names (`Days`, `Site`) and the header rows as they are. Anyone who finds the sheet's link can read it, but only the host can edit it. If the sheet can't be reached, or its Days tab doesn't have 29 rows, the site shows the words in `content.js`.

## Files
`content.js` default words, podcast episodes, picture captions. `app.js` the page. `style.css` the look. `art/` pictures.
The files use the visitor's own date to pick the day.

## Pictures
From Wikimedia Commons. Public domain, except `art/eden.jpg` (Athanasius Kircher, Arca Noe, 1675): Wellcome Collection, CC BY 4.0, cropped and tinted.
