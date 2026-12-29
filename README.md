# Portfolio
Needs Node.js 20 or newer.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

## Structure
    index.html, package.json, *.config.js
    public/            your photo and screenshots
    src/data/          portfolio.js (all content)
    src/components/    Navbar, Hero, Sections, Contact, ui
    src/App.jsx, main.jsx, index.css

## Make it yours (src/data/portfolio.js)
- Personal info and social links: `profile` and `about`.
- Photo: copy to public/me.jpg, set `photo:'/me.jpg'`.
- Projects: edit `projects`; add image, repo, demo. A new category adds a filter.
- Timeline and certifications: `timeline`.
- Colours and fonts: tailwind.config.js (glow colours also appear in components).

## Contact form
Without a key, the form opens the visitor's email app.
For direct delivery, get a free access key at web3forms.com, copy .env.example to .env,
paste the key, and restart. Add the same variable in your host's settings when deploying.

## Before publishing
Replace the placeholder email, LinkedIn URL, interests and timeline entries.
