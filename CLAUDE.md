# CLAUDE.md — Project Context for Claude Code

## Project Summary

A static FreeCodeCamp survey/registration form built with pure HTML5 and CSS3. No backend, no build tools, no package manager. Deployed live via GitHub Pages.

## Links

| | URL |
|---|---|
| Live Site | https://tanhoang0803.github.io/website-registration-form/ |
| GitHub Repo | https://github.com/tanhoang0803/website-registration-form |

## File Map

| File         | Purpose                              |
|--------------|--------------------------------------|
| `index.html` | Survey form markup                   |
| `style.css`  | Form and page styles                 |
| `script.js`  | Client-side scripts                  |
| `README.md`  | Project documentation                |
| `CLAUDE.md`  | AI tooling context (this file)       |

## How to Run

Open `index.html` directly in a browser, or visit the live site above. No server, install, or build step needed.

## Known Issues (pre-existing)

- `#button-group` CSS selector does not match the HTML which uses `class="button-group"` — should be `.button-group`
- Footer has low contrast (blue text on blue background)
- Age field is marked `required` in HTML but labelled "optional" in the UI
- Form has no `action` attribute and no JS submit handler — submission does nothing
- Some `id` values are duplicated across label and input elements (e.g., `id="name"`, `id="email"`)

## Conventions

- Pure HTML5/CSS3 — do not introduce JavaScript or external dependencies unless explicitly requested
- No build pipeline — keep changes directly editable in a browser without any compilation
- Maintain the existing color scheme (`#ebd8d8`, `#e0e0e8`) and font stack (Helvetica, Arial, sans-serif) unless asked to change them
- Preserve FreeCodeCamp-required element IDs (`survey-form`, `name`, `email`, `number`, `dropdown`, `submit`) for test compliance

## Author

TanQHoang — hoangquoctan.1996@gmail.com
