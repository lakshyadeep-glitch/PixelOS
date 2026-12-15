# Contributing to PixelOS

Thanks for helping out! Here is how to get started.

## Setup

1. Fork the repository and clone it.
2. Open `index.html` in your browser (or run `python3 -m http.server`).
3. Edit files in `css/` and `js/`, then refresh the page.

There is no build step and no dependencies.

## Guidelines

- Keep it plain HTML, CSS and JavaScript.
- Keep the Windows 98 look: gray faces, 3D bevels, navy title bars.
- Each app is one function in `js/pixelos.js` that calls `open()`.
- Make sure new apps work with touch as well as mouse.
- Never use `alert()`, `confirm()` or `prompt()`. Use `note()` and `dlg()` instead.

## Pull requests

1. Create a branch: `git checkout -b feature/my-app`
2. Commit with a clear message: `Add Minesweeper app`
3. Open a pull request and describe what you changed. A screenshot helps.
