# The Forgotten Desktop

![A 2006-era desktop on a black CRT monitor, with Postbox open](docs/screenshot.jpg)

A narrative horror game that plays out on a simulated 2006 desktop. A computer is found, still warm, in a storage unit that was last opened in 2006.
Its files change while you read them, its apps leave you messages, and the machine slowly tells you what happened to its owner, Nora Vance,
and to the man whose voice is still inside it.

No build step, no dependencies, no server code. It is plain HTML, CSS and JavaScript.

**Play it:** `https://drshadowxz.github.io/forgotten-desktop/` (after you enable GitHub Pages, see below)

## Content note
Themes of dementia, grief, surveillance, and horror (including jump scares, flashing, and sudden sound).
Horror can be turned off or down, and motion reduced, on the title screen and in System > Settings. Best with headphones; it also works muted.

## Features
- A working fake OS: windows, Start menu with search, Run, lock screen, screensaver, tray flyouts, Recycle Bin, rename/delete/new folder, Task Manager.
- 14+ apps: files, mail (with replies that get answers), browser, voice recordings, console, phone, clock/calendar, calculator, games, notes, and more.
- A mystery told through files that change, honest blanks that fill in as you read, and a Casebook with connections to uncover.
- 27 endings (13 horror), 96 achievements, replay any ending you have seen.
- A virus that mutates, corrupts files, uploads itself and overheats the machine, and a late game of scripted horror set-pieces.
- Export/import your save, comfort and accessibility options.

## Run it locally
Any static server works:

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

Opening `index.html` directly also works in most browsers. Progress is saved in your browser's local storage.

## Publish on GitHub Pages
1. Create a new repository on GitHub and push this folder to the `main` branch.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/pages.yml`) checks that every script parses and deploys the site. The link appears in the workflow run.

```bash
git init -b main
git add .
git commit -m "The Forgotten Desktop"
git remote add origin https://github.com/DrShadowXZ/forgotten-desktop.git
git push -u origin main
```

## How to play
See [GUIDE.md](GUIDE.md), or press **F1** in the game. It has a checklist, a three-level hint ladder for every puzzle, and tips.

## Project layout
```
index.html          page shell (monitor, script order)
css/os.css          all styling
js/core.js          state, save/load, events, sound
js/ui.js            window manager, icons, dialogs
js/data/            story content: files, mail, web, media, WREN dialogue, endings
js/apps/            the programs
js/horror.js, virus.js, scare.js, director.js, audio.js   the horror systems
js/main.js          intro, boot, login, desktop shell
```

## Credits and licence
All characters, companies, and events are fictional. Code and text are released under the MIT licence (see [LICENSE](LICENSE)).
