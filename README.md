# parthamradkar.com

free of dependecsdfcvies

## project-add

1. Drop images/videos into `assets/`, named `<id>-whatever.jpg`
   (keep photos under ~1 MB — resize with `sips -Z 1800 file.jpg`).
2. Open [js/projects.js](js/projects.js), copy the TEMPLATE from the top
   comment, paste it at the top of the `PROJECTS` list, fill it in.
3. Commit. A git pre-commit hook (`.git/hooks/pre-commit`) runs
   `node build.js` and adds what it makes to the commit. That bakes the
   projects into plain html (`<id>.html` + the grid in `index.html`) so
   the site works without javascript, which is what ai models and
   crawlers need. Run `node build.js` yourself to preview before
   committing. Hooks arent part of the repo, so on a fresh clone run the
   command by hand, otherwise a new project's card links to a page that
   doesnt exist.

## Structure

```
index.html        home (grid is baked in by build.js, then redrawn by js)
<id>.html         one page per project — GENERATED, dont edit by hand
project.html      template for those pages (old ?p=<id> links still work)
build.js          bakes js/projects.js into the html above
llms.txt          GENERATED plain-text index for ai models
sitemap.xml       GENERATED (robots.txt too)
js/projects.js    project data lives here
js/main.js        home renderer
js/project.js     project page renderer
js/gallery.js     lightbox
css/              styles
assets/           media (assets_originals/ = uncompressed backups, not deployed)
```
