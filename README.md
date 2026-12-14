<div align="center">

#  PixelOS

**A Windows 98 style desktop that runs entirely in your browser.**
No frameworks. No build step. No server. Just HTML, CSS and JavaScript.
>>>>[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-Open_PixelOS-008080?style=for-the-badge)](https://lakshyadeep-glitch.github.io/PixelOS/)

![License: MIT](https://img.shields.io/badge/license-MIT-1084d0?style=for-the-badge)
![Vanilla JS](https://img.shields.io/badge/vanilla-JavaScript-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)
![Dependencies: 0](https://img.shields.io/badge/dependencies-0-008080?style=for-the-badge)
![PRs welcome](https://img.shields.io/badge/PRs-welcome-000080?style=for-the-badge)

[Try it](#-quick-start) · [Features](#-features) · [Add an app](#-add-your-own-app) · [Roadmap](#-roadmap) · [Contribute](#-contributing)

<!-- Add a screenshot or GIF here: <img src="assets/screenshot.png" alt="PixelOS desktop" width="720"> -->

</div>

---

##  What is PixelOS?

PixelOS is a tiny retro operating system made of web pages. You get a teal desktop, a taskbar with a Start menu, and real draggable windows. You can make folders, write files, browse a page, draw a picture, and play a game. Everything you save stays in your browser, so it is still there when you come back.

It is a fun project to read, hack on, and learn from: the whole thing is a few hundred lines of plain JavaScript.

##  Features

|   | App   | What it does |
| :---: | --- | --- |
| M | **My Computer** | File explorer with folders, New Folder, New File, Delete and Up |
| N | **Notepad** | Edit text files with Save and Save As (Ctrl+S works too) |
| B | **Browser** | Address bar, back and forward, a start page, and real websites in a frame |
| C | **Calculator** | Button grid with `+ - * / % ^` |
| P | **Paint** | Color palette, thin and thick brush, Clear |
| S | **Snake** | Arrow keys, WASD, or swipe on a phone |

**Desktop features**

-  Draggable windows with minimize, maximize and close
-  Taskbar with one button per open window
-  Start menu and a classic Shut Down screen
-  Files saved in your browser with `localStorage`
-  Works on desktop and on phones

##  Quick start

You do not need to install anything.

**Option 1: open the file**

Double-click `index.html`.

**Option 2: use a local server**

```bash
git clone https://github.com/<your-username>/PixelOS.git
cd PixelOS
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

##  Deploy with GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, pick **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then save.
5. After a minute your desktop is live at `https://<your-username>.github.io/PixelOS/`.

##  Project structure

```text
PixelOS/
├── index.html        Page markup: desktop, taskbar, Start menu, boot screen
├── css/
│   └── style.css     The Windows 98 look: bevels, title bars, taskbar
├── js/
│   └── pixelos.js    File system, window manager and every app
├── README.md
├── CONTRIBUTING.md
├── LICENSE
└── .gitignore
```

##  How it works

```mermaid
flowchart LR
  A[index.html] --> B[css/style.css]
  A --> C[js/pixelos.js]
  C --> D[(File system<br/>in localStorage)]
  C --> E[Window manager<br/>open · focus · drag]
  E --> F[Apps]
  F --> G[My Computer]
  F --> H[Notepad]
  F --> I[Browser]
  F --> J[Calculator]
  F --> K[Paint]
  F --> L[Snake]
  D --- G
  D --- H
```

`js/pixelos.js` is split into four sections:

1. **File system**: a tree of folders and files stored as JSON in `localStorage`.
2. **Window manager**: `open()` creates a window and handles focus, dragging, minimize and maximize.
3. **Apps**: `explorer()`, `notepad()`, `browser()`, `calc()`, `paint()` and `snake()`.
4. **Desktop**: icons, Start menu, clock, boot and shut down.

##  Add your own app

Write a function that calls `open()`, then add it to the `APPS` list.

```js
function hello(){
  open({title:'Hello', icon:'', w:300, h:200, build:function(body, win){
    el('div', '', body, 'Hello from my app!');
  }});
}

// Add it to the APPS list near the bottom of the file:
// ['Hello', '', hello]
```

Helpers you can use:

| Helper | What it does |
| --- | --- |
| `el(tag, className, parent, text)` | Builds an element |
| `btn(text, parent)` | Makes a Windows style button |
| `note(message)` | Shows a message box |
| `dlg(title, msg, input, buttons, callback)` | Shows a dialog with buttons |

##  FAQ

<details>
<summary><b>Why is a website blank in the Browser app?</b></summary>

Many websites forbid being shown inside other pages. When that happens, use the **Open in a real tab** link under the page. Typing words instead of an address searches Wikipedia.
</details>

<details>
<summary><b>Where are my files stored?</b></summary>

In your browser's `localStorage`, under the key `pixelos.fs`. Clearing site data removes them.
</details>

<details>
<summary><b>Does it need internet?</b></summary>

No, except for the Browser app when you visit real websites.
</details>

##  Roadmap

- [ ] Drag and drop files between folders
- [ ] Right-click menu on the desktop and in the explorer
- [ ] Recycle Bin
- [ ] Minesweeper
- [ ] Wallpapers and color themes
- [ ] Terminal app
- [ ] Browser tabs and bookmarks

##  Contributing

Ideas and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

##  License

Released under the [MIT License](LICENSE).

<div align="center">

Made with love and a lot of 3D bevels ;)

</div>
