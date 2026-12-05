# Chambers File

A one-page paralegal workfile for GitHub Pages. The homepage is `index.html`. What it lists is `library.config.js`. The documents live in `papers/`.

## Publish

1. Create a public GitHub repository.
2. Upload **the contents of this folder** to the repository root, so `index.html` is at the top and not inside another folder.
3. Settings, then Pages, then Deploy from a branch. Branch `main`, folder `/ (root)`.
4. The site opens at `https://USERNAME.github.io/REPO/`.

## Attach a document so it shows on the homepage

GitHub Pages has no upload form. A file appears only if it is in the repository **and** named in the config.

1. Add the file under `papers/`. Example: `papers/motion-to-compel.pdf`. Use letters, numbers, and hyphens. Paths are case-sensitive.
2. Open `library.config.js` and read the comments at the top.
3. Copy an entry inside `items`. Set `file` to `papers/motion-to-compel.pdf` with **no leading slash**.
4. Commit and push. `index.html` loads the config and adds a card. Open the card to read it on the page.

Do not write `/papers/motion-to-compel.pdf`. On a project site that URL skips the repository name and returns a missing page.

Word and Excel files are shown as a readable page. The original download sits in `papers/originals/` and the Open link fetches it. PDF opens directly.

The names on the cards are the names from the Drive download. This page is not legal advice.
