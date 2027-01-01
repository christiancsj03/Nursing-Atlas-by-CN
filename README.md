# Nursing Atlas by CN

## Structure
- `index.html` website, `view.html` workbook viewer with the Back button
- `js/data.js` **the only file you edit** to manage folders and materials
- `js/app.js`, `css/style.css`, `assets/` code, design, logo
- `references/` your materials

## Hierarchy and navigation
NP1-NP5: Home > collection > major folder > subfolder > materials. A major folder without subfolders shows its materials at once. Foundationals: Home > Foundationals > subject > materials.
Each NP collection has one container folder on GitHub (such as `np1/community-health-nursing`). Its line in `js/data.js` is named `-`, so the website skips that page. Keep those five lines, and keep the container in the path when adding folders.

**TOS:** put files directly in `references/tos/` and add a FILES line. With one file, the TOS card opens it at once. With two or more, the card lists them.

## How to Manage Your Nursing Atlas Folders
Folder names: lowercase letters, numbers and hyphens only (`renal-disorders`).
Below, `NP3` means `np3/surgical-nursing-and-physiological-responses`.

**Edit the settings:** on GitHub open `js/data.js`, click the pencil, make the change between the backticks, click **Commit changes**.

**Add a major folder** (inside the container folder)
1. In `references/`, open the parent folder. Choose Add file > Create new file, type `new-folder/keep.txt`, commit.
2. Add under FOLDERS: `NP3/new-folder | New Folder`

**Add a subtopic** (example: Renal Disorders)
1. Create `references/NP3/fluids-electrolytes-and-acid-base-balance/renal-disorders/keep.txt`
2. Add: `NP3/fluids-electrolytes-and-acid-base-balance/renal-disorders | Renal Disorders`

**Upload a material** (HTML, PDF, EPUB, image and so on)
1. Open its folder on GitHub > Add file > Upload files > Commit.
2. Add under FILES: `NP3/perioperative-nursing/preoperative-care | checklist.html | Preoperative Checklist`
TOS example: `tos | my-tos.html | Table of Specifications`

**Remove a folder**
1. Delete its FOLDERS line, the lines of folders inside it, and their FILES lines. The website stops showing them.
2. The files stay on GitHub until you delete them (open each file > ⋯ > Delete file). Keep any you still want by moving them first.

**Rename or move a folder**
1. A new display name only: change the text after `|`. Nothing else.
2. New folder name or place: for each file, open it, click the pencil, and edit the path in the name box (`../` goes up one folder), then commit. This works for text files such as HTML. For PDFs, images or EPUBs, download, upload to the new folder, then delete the old copy.
3. Create `keep.txt` in empty new folders.
4. In `js/data.js`, change the old path to the new one on every FOLDERS and FILES line that contains it.

**Check your change:** wait a few minutes, refresh the site, open the folder and the file. A warning box on Home names wrong lines in `data.js`. "File not found" means the name or folder does not match exactly (capitals count). If the whole page is blank, a backtick was probably deleted: open the file's History and restore the earlier version.

## HTML workbooks
Open them from Nursing Atlas to get **← Back to Nursing Atlas**, which returns to the page you came from. The workbook file is not changed. Opening the raw file address directly shows no button. Keep a workbook's own images and scripts beside it. Add the viewport meta tag for phone layouts.

## Publish or update on GitHub Pages
1. Extract the ZIP. **If you already edited `js/data.js` or added files on GitHub, keep a copy of your `data.js` first: uploading replaces it.**
2. Repository > Add file > Upload files. Drag in everything inside the extracted folder and commit. Uploading does not delete files you leave out. GitHub allows 100 files per upload.
3. First time only: Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
4. Check the Actions tab for a green tick, then refresh your site (Ctrl+F5 on a computer).
