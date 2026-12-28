# PoliticalAspirant-Website

Leadership and constituency website for Gitari Muthomi, built with HTML, CSS and JavaScript.

## Run locally
1. Open the `gitari-muthomi-website` folder in VS Code.
2. Start the root `index.html` using the Live Server extension.

## Pages
- `index.html` — homepage
- `pages/about.html` — professional identity and biography placeholder
- `pages/vision.html` — leadership vision
- `pages/development.html` — proposed development agenda
- `pages/constituency.html` — Chuka/Igambang’ombe constituency portal
- `pages/news.html` — verified news and updates placeholder
- `pages/article.html` — reusable individual article layout
- `pages/gallery.html` — authentic photo/video gallery placeholder
- `pages/contact.html` — community enquiry form

## Before publishing
- Confirm the hero portrait is an approved photograph of Gitari Muthomi.
- Add only verified biography details, official contact information and confirmed social media accounts.
- Add authentic, accurately captioned constituency photographs.
- Publish only verified news and project information.
- Review all wording and confirm the proposed priorities reflect the intended public position.

## Contact form
The contact form is configured for Netlify Forms (`data-netlify="true"`). It will be collected after deployment to Netlify with form detection enabled. Test it on the deployed site and check the Netlify dashboard under Forms. If you use another host, connect the form to a secure backend before launch.

## Technical notes
- No JavaScript framework or build step is required.
- The design uses Google Fonts when online and system font fallbacks otherwise.
- Navigation is path-relative, supporting local preview and Netlify hosting.
- Motion respects the visitor's reduced-motion preference.
- No database or storage backend is configured.
- No administrator login/CMS is included. A CMS can be added once the preferred publishing workflow is confirmed.
