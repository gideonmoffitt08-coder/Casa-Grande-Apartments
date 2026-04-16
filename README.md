# Casa Grande Apartments

Marketing website for Casa Grande Apartments located at
**5700 Thousand Oaks Cir, Houston, TX 77092**.

## Structure

- `index.html` – Single-page site with sections for Home, About, Floor Plans,
  Amenities, Gallery, Location, and Contact.
- `styles.css` – Responsive styling with a warm terracotta/green palette,
  Playfair Display + Inter typography, and reveal-on-scroll animations.
- `script.js` – Mobile nav, sticky header state, active-link highlighting,
  scroll animations, and contact-form validation.

## Running locally

The site is fully static. Open `index.html` directly in a browser, or serve
the folder with any static server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Sections

- **Hero** – Introduction with call-to-action buttons.
- **About** – Community overview and highlights.
- **Floor Plans** – 1, 2, and 3 bedroom layouts (The Oak, The Magnolia,
  The Cypress) with sample pricing.
- **Amenities** – Pool, fitness center, covered parking, laundry, playground,
  24/7 maintenance, pet friendly, and more.
- **Gallery** – Placeholder image tiles ready to be swapped for real photos.
- **Location** – Embedded Google Map and nearby drive times.
- **Contact** – Leasing office details and an inquiry form (demo / client-side
  validation only — wire to a backend or form service for production use).

## Customization notes

- Replace the placeholder gallery backgrounds in `styles.css`
  (`.g1`–`.g6`) with real property photos.
- Update phone number and email addresses in `index.html` (search for
  `leasing@casagrandehouston.com` and `(713) 555-0123`).
- Adjust floor-plan pricing and square footage as needed in the
  **Floor Plans** section of `index.html`.
