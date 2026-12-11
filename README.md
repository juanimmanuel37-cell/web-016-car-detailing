# Kilau Motor Detailing – Prototype Website (WEB-016)

A single-page, three-section website for a **fictional** car detailing business in South Jakarta.

## Running the project
Open `index.html` in a browser, or use the Live Server extension in VS Code. No build step or dependencies are required. Keep `index.html`, `styles.css` and `script.js` in the same folder.

## Key features
- **Hero** with call-to-action buttons and fictional highlights.
- **Package comparison**: cards plus a feature table (proper `scope` headers; the table scrolls inside its own container on small screens, so the page never overflows horizontally).
- **Enquiry form** with six fields and client-side validation (name, email, Indonesian WhatsApp number, package, date, message). Errors appear per field (`role="alert"`), and focus moves to the first invalid field. No data is sent anywhere.
- **Mobile navigation**: hamburger button with `aria-expanded`, closes with the Esc key.
- **Accessibility**: skip link, semantic headings (h1 > h2 > h3), `<label for>` on every input, visible focus styles, dark mode, and `prefers-reduced-motion` support.

## Testing checklist
| Test | 360px | 1280px |
|---|---|---|
| No horizontal scrolling | ✔ | ✔ |
| Navigation works | hamburger menu | inline menu |
| Keyboard (Tab/Enter/Esc) | ✔ | ✔ |
| Invalid input shows errors | ✔ | ✔ |

## Deployment
Push the files to GitHub, then enable GitHub Pages (Settings > Pages > branch `main`), or import the repository into Netlify or Vercel.
