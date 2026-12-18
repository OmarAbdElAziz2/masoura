# مصورة — Masoura

An Arabic-first photography school for women: six courses, instructors and prices,
course pages with the full curriculum, enrolment that reaches a real API, a gift
flow with single-use codes, a journal, and an about page.

- Front end: plain HTML, CSS and JavaScript. No framework, no build step, no external
  requests at runtime (fonts and artwork are local). Motion is CSS transforms driven by
  scroll and pointer, and it all stops under `prefers-reduced-motion`.
- Back end: `server/masoura.js` — Express router and Mongoose models for the shared
  Node service, mounted at `/api/masoura`.
- Deploy: GitHub Pages, branch `gh-pages`, repository root.

## Local

```bash
python3 -m http.server 8099
# http://127.0.0.1:8099/index.html
```

## API

`assets/js/config.js` sets the service base. The site reads courses from
`GET /api/masoura/courses` when the service answers, and writes enrolments,
gifts and newsletter signups to it. If the service is unreachable the interface
keeps working on its bundled content and queues the submission locally, saying so
plainly instead of pretending it was saved on the server.

## Pages

`index.html` · `courses.html` · `course.html?c=<slug>` · `gift.html` · `blog.html` ·
`about.html` · `404.html`

## Build

`python3 tools/build_pages.py` regenerates the HTML pages from one shared shell
(header, drawer, footer) so they cannot drift apart.
