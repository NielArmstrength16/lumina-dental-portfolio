# LUMINA Dental & Aesthetic Clinic — Commercial Portfolio Website

A responsive, editorial-style static business website built for a fictional dental clinic (**LUMINA Dental & Aesthetic Clinic**, Davao City, Philippines) using **HTML5**, **CSS3**, and **Vanilla JavaScript** with zero frameworks or external backend dependencies.

---

## Visual Direction

| Role | Color | Hex |
| --- | --- | --- |
| Primary (Muted Sage Green) | Sage | `#879B83` *(deep contrast variant `#62765E` for button readability)* |
| Secondary (Warm Ivory) | Ivory | `#F8F7F2` |
| Background | White | `#FFFFFF` |
| Body & Heading Text | Deep Charcoal | `#30352F` |
| Accent | Soft Beige | `#EAE5D9` |

- **Headings**: `Playfair Display` (Google Fonts, serif fallback)
- **Body & UI**: `Plus Jakarta Sans` (Google Fonts, system sans-serif fallback)

---

## Project Structure

```text
lumina-dental/
├── index.html                   # Complete semantic HTML5 landing page (Sections A–K + Modals)
├── css/
│   └── style.css                # Responsive editorial stylesheet & reduced-motion support
├── js/
│   └── script.js                # Navigation, service modal, gallery lightbox, form validation & WhatsApp config
├── assets/
│   ├── favicon.svg              # Placeholder LUMINA SVG favicon
│   └── images/                  # Local illustrative photography assets
│       ├── hero-clinic.jpg
│       ├── intro-care.jpg
│       ├── dentist-1.jpg
│       ├── dentist-2.jpg
│       ├── dentist-3.jpg
│       ├── gallery-reception.jpg
│       ├── gallery-treatment.jpg
│       ├── gallery-consultation.jpg
│       └── gallery-equipment.jpg
└── README.md
```

---

## Running Locally

Because this is a pure static HTML/CSS/JS site, you can run it with any lightweight local static server:

### Option 1: Python (Built-in)
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 2: Node.js (`npx serve`)
```bash
npx serve . -l 8080
```

### Option 3: VS Code Live Server
Open the project folder in VS Code and click **Go Live** on `index.html`.

---

## Image Assets & Attribution

All photographic assets stored locally in `assets/images/` are **custom AI-generated illustrative portfolio visuals** created specifically for this concept website to maintain cohesive lighting and color harmony without hotlinking unreliable external URLs:

- `hero-clinic.jpg` — Illustrative dentist-patient consultation scene.
- `intro-care.jpg` — Illustrative boutique dental clinic lounge interior.
- `dentist-1.jpg`, `dentist-2.jpg`, `dentist-3.jpg` — Illustrative studio portraits for fictional sample clinician profiles.
- `gallery-reception.jpg`, `gallery-treatment.jpg`, `gallery-consultation.jpg`, `gallery-equipment.jpg` — Illustrative concept images for clinic reception, treatment room, consultation area, and equipment.
- **External fonts**: Google Fonts (`Playfair Display` and `Plus Jakarta Sans`) loaded via `fonts.googleapis.com`.

> **Important:** None of the photographs represent actual LUMINA Dental & Aesthetic Clinic facilities or real dental practitioners. Replace all visuals with genuine, clinic-owned photography before commercial publication.

---

## Placeholders to Replace Before Commercial Launch

Before deploying this site for a paying dental clinic client, update the following items:

1. **Brand & Domain Metadata (`index.html`)**
   - Update `<title>`, `<meta name="description">`, Open Graph `og:image` (use absolute production URL), and replace `assets/favicon.svg` with the client's final brand mark.
2. **Dentist Profiles (`index.html` — `#dentists`)**
   - Replace fictional names (`Dr. Clara Mendoza`, `Dr. Mateo Villanueva`, `Dr. Sofia Bautista`), placeholder biographies, and sample portraits with real dentists, verified PRC license/registration numbers (as permitted by local regulations), and official portraits.
   - Remove the `Sample Portfolio Content` notice and `Sample Profile` badges.
3. **Clinic Photography (`assets/images/` & `#gallery`, `#home`, `#about`)**
   - Replace all illustrative concept `.jpg` files with authentic clinic photography and remove the illustrative captions.
4. **Patient Testimonials (`index.html` — `#experience`)**
   - Replace the three clearly labeled fictional demo quotes with genuine, consented patient reviews (or hide the section until verified reviews are collected) and remove the `Fictional Demonstration Content` notices.
5. **WhatsApp & Messenger Integration (`js/script.js` & `index.html`)**
   - In `js/script.js`, update `LUMINA_CONFIG`:
     - `whatsappNumber`: Replace `'639000000000'` with the clinic's real international-format WhatsApp number (e.g., `'63917XXXXXXX'`).
     - `whatsappDisplay`: Update the formatted display number.
     - `messengerUrl`: Replace `'https://m.me/luminadental.placeholder'` with the clinic's real Facebook Page Messenger URL.
     - `isPlaceholderContact`: Set to `false` so WhatsApp and Messenger buttons launch directly.
6. **Location, Contact Info & Map (`index.html` — `#contact` & `<footer>`)**
   - Add the clinic's real Davao City street address, real phone number, real email address, verified operating hours, and real social media URLs (Instagram, Facebook, Messenger).
   - Replace the stylized Davao City SVG map placeholder with a live Google Maps embed pointing to the verified clinic pin.
7. **Appointment Form Backend (`index.html` & `js/script.js`)**
   - Connect `#appointment-form` to a clinic email/CRM endpoint (such as Formspree, Netlify Forms, or a clinic booking platform) and remove the frontend-only demo notices once live submission is active.

---

## Known Limitations

- **Frontend-only appointment form**: The inquiry form performs full client-side validation and displays an interactive confirmation summary, but does not send emails, store records, or schedule real appointments.
- **Placeholder messaging links**: WhatsApp and Messenger buttons run in transparent demo preview mode until `LUMINA_CONFIG.isPlaceholderContact` is set to `false` with real client contact details.
- **No live map geocoding**: The Location & Contact map area intentionally displays a stylized general Davao City area graphic with a link to Davao City on Google Maps so no street address is fabricated.
- **Google Fonts dependency**: Typography gracefully falls back to Georgia / system sans-serif if viewed completely offline.
