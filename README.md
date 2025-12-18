
# Women in Business – UW–Stevens Point (Website)

A clean, static website for the **Women in Business Club** at **UW–Stevens Point**. The codebase is simple, fast, and easy to host anywhere, including GitHub Pages. It comprises semantic HTML, modular CSS, and a lightweight JavaScript file for the contact form.

---

## 📁 Project Structure

```
.
├── README.md
├── index.html                  ← homepage at repo root
├── html/
│   ├── about.html
│   ├── board.html
│   ├── contact.html
│   ├── events.html
│   └── sponsorship.html
├── css/
│   ├── main.css
│   ├── about.css
│   ├── board.css
│   ├── contact.css
│   ├── events.css
│   └── sponsorship.css
├── js/
│   └── contact_form.js
├── about_page_photos/
│   ├── Anna_Sierra_Sierra_09_24_meeting.jpg
│   ├── Kasey_Emma_12_11_meeting.JPG
│   └── WIB_Club_Logo.svg
├── board_page_photos/
│   ├── fall_2024_officer_team.jpg
│   ├── fall_2025_officer_team.JPG
│   ├── phalisa_haley_engagement_fair.jpeg
│   ├── spring_2025_officer_team.jpg
│   └── wib_exutive_board/
│       ├── Anna_Petri.jpg
│       ├── Emma_Menozzi.jpg
│       ├── Haley_Densow.jpg
│       ├── Kasey_Uschan.jpg
│       ├── Leah_McElhaney.jpg
│       └── not_pictured_place_holder.png
└── events_page_photos/
    ├── wib_09-10-25_Fall_2025_kickoff_meeting.JPG
    └── wib_BMO_wealth_speakers.jpg
```

---

## 🌐 Pages

- **`index.html`** – Public homepage with site title, logo, and quick links into the site.
- **`html/about.html`** – Mission & vision with an image grid.
- **`html/board.html`** – Executive Board photos and current officers.
- **`html/events.html`** – Fall 2025 events and guest speakers.
- **`html/sponsorship.html`** – Corporate sponsorship overview with contact button.
- **`html/contact.html`** – Contact details and a simple form.

---

## 🛠️ Front‑End Architecture

- **HTML**: Semantic markup for clear structure and accessibility.
- **CSS**: Global styles in `css/main.css` (header, nav, footer, typography, shared `.section-card`), with page‑specific styles in separate files.
- **Layout**: Modern Flexbox/Grid patterns; consistent spacing and gradient cards.
- **JavaScript**: `js/contact_form.js` provides client‑side form handling (intercepts submit, shows a friendly confirmation, resets fields). No tracking, storage, or backend dependencies.

---

## ♿ Accessibility & UX

- Meaningful `alt` text on imagery and labels on form fields.
- Readable color contrast and consistent typography.
- Keyboard‑friendly focus states on inputs.

---

## 🚀 Hosting

This is a static site with **no build step** and **no external frameworks**. It’s ideal for GitHub Pages: place `index.html` at the root and keep content pages inside `html/` with assets referenced relatively (as in the structure above).

---

## 📄 License & Attribution

### Images, Media, and Logo Usage
- All images, photos, and media in this project — **including the club logo (`about_page_photos/WIB_Club_Logo.svg`)** — are proprietary to **Women in Business – UW–Stevens Point** and/or their respective owners. **They may not be reused, redistributed, or modified without prior written permission.**
- Any images or media that were not created by the author are included **for educational or demonstration purposes only** and may not be reused, redistributed, or modified without permission from the original owners.
- If you plan to reuse this project, please replace any images or media with your own or with properly licensed alternatives.

### Code
Unless otherwise noted, the HTML/CSS/JS in this repository is provided to showcase the site implementation and structure. Please honor the media restrictions above when cloning or forking.

---

## 🙌 Maintainers

- Site maintained by **Women in Business Club officers**.
- Primary maintainer: **Anna**.
- Contact: **Women.in.Business@uwsp.edu**