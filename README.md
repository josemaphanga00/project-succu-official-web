# Project Succulent

Static site. No build step: open `index.html` or serve the folder with any static host.

- `index.html`: markup, SEO and social metadata
- `css/styles.css`: Calm Terminal tokens, layout, motion system
- `js/main.js`: nav, hero code reveal and decode, scroll reveals, project explorer, enquiry form, thank-you terminal

## Before launch
- Project "Go to website" links currently point to `#`. Replace each `href="#"` in `index.html` with the client's live URL.
- Add screenshots inside each `.plate` (see the comment above the projects list).
- Enquiry form: set `data-endpoint` on `<form id="enquiry">` to a URL that accepts a JSON POST (name, email, phone, message). Until then the thank-you shows a preview line.
- Add an `og:image` and a canonical URL once the domain is known.
# project-succu-official-web
