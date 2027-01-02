# Nikhil Kumar’s portfolio

## GitHub and Netlify

This is a ready-to-publish static site. The homepage is `index.html` at the repository root. Netlify publishes `.` without a build command.

1. Extract the ZIP. Copy its contents into the root of your repository, alongside the existing `index.html`. Replace matching files and merge matching folders. Keep your existing Git history.
2. Confirm that `index.html`, `style.css`, `site.js`, `app-release.apk`, `netlify.toml`, `assets/`, `demos/` and `pages/` are at the top level.
3. Commit to the branch Netlify watches. Check the deploy in Netlify after the push.

## Local preview

Open `index.html` for a quick look. To test the entire site, run `python -m http.server 8080` from the root and visit [the local site](http://localhost:8080/). FWScript needs HTTP or HTTPS and an internet connection for its Pyodide runtime.

## Optional editing tools

The site works as uploaded. To regenerate it from the templates, use the following files. Commit the regenerated HTML and JavaScript with your edits.

- Edit `projects.mjs` for the project order, summaries, repository paths, details and live URLs. Check each repository for a finished app or tool and add its source path to `reviewedSources` in `verify.mjs` after review. Exclude personal records and coursework. To add a demo, set the project’s `live` property to its public HTTPS address. A project without a demo gets a source link. Keep the list curated. When retiring a project, remove its HTML file and cover image as well.
- Edit `build.mjs` for the shared page template, introduction, skills, contact details and navigation. The small inline symbols are in `icons.mjs`.
- Edit `style.css` for themes and responsive layouts. Browser interactions live in `site.js`.
- Replace `assets/nikhil.webp` with a square transparent portrait to update the hero and About section. The background landscape is `assets/lake.webp`.
- Run `node build.mjs` from this folder after editing the template, project data, or icons. Node.js 22 is sufficient. There are no npm dependencies. Rebuilding replaces the homepage and project pages.
- Run `node verify.mjs` to check the pages, navigation links and assets.

## Project sources

- [BizStorm](https://github.com/Nikhil-Waswani/Vision-Forge-Code) runs from the complete game file in `demos/bizstorm`. Progress is local to the browser and website.
- [FWScript](https://github.com/Nikhil-Waswani/fwscript-compiler) runs in `demos/fwscript`. Its static and Python paths are relative so the compiler can run inside the portfolio.
- MediLink, Communicator and the AQI dashboard run on their original hosting services. The dashboard may take time to wake up. Source links open GitHub. Note Pad uses the original Android package.
- ScamShield AI uses the project’s text classifier in a local browser demo. The script bundles the detector, rules and weights from the [original source](https://github.com/Nikhil-Waswani/ScamShield-AI/tree/83ffd25eb77eca9dd417c455f7f8b8353d4952a8) and a portfolio-specific form. The full repository also supports media and server-based checks.
- The Research section covers my work as a co-author at Sukkur IBA University in 2024–2025. Update its text in `build.mjs`.
- The project illustrations are custom artwork. Font, Devicon, Lucide and Three.js licenses are included with their assets.

The contact form opens a draft in the visitor’s email app. Direct email and phone links and a copy button are also available. Visitors send the message themselves. The site has no server-side form or visitor database.
