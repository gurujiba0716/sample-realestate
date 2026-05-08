# Sample Real Estate Demo Site

This is a premium demo website for a fictional real estate agency in Phnom Penh, Cambodia. It is built with simple files so it can be adapted later for WordPress.

## 1. File Structure

- `index.html`  
  Loads the page, CSS, React CDN, and `script.js`.

- `style.css`  
  Controls all colors, spacing, layout, responsive design, cards, buttons, and mobile menu styling.

- `script.js`  
  Contains the website content, React components, property data, language switch, smooth scrolling, search demo, and contact form demo.

- `assets/`  
  Contains generated demo images for the hero, property cards, and area cards. These are not real company photos.

## 2. How To Change The Company Name

Open `script.js` and find:

```js
const siteConfig = {
  companyName: "Sample Real Estate",
```

Replace `Sample Real Estate` with the new company name.

If you also want to change footer contact details, update these values in the same block:

```js
phone: "+855 12 345 678",
email: "info@samplerealestate.com",
address: "Phnom Penh, Cambodia",
```

## 3. How To Change The Colors

Open `style.css` and edit the color variables at the top:

```css
:root {
  --navy: #061a33;
  --gold: #c8963e;
  --beige: #f5efe5;
  --gray: #f3f5f7;
}
```

Recommended changes:

- Change `--navy` for the main dark brand color.
- Change `--gold` and `--gold-2` for buttons and accents.
- Change `--beige`, `--warm`, and `--gray` for background sections.

## 4. How To Change Property Cards

Open `script.js` and find:

```js
const properties = [
```

Each property card has this structure:

```js
{
  title: { en: "BKK1 Modern Apartment", km: "អាផាតមិនទំនើប BKK1" },
  image: "assets/property-modern-apartment.png",
  area: "BKK1",
  price: "$1,200",
  type: { en: "Apartment", km: "អាផាតមិន" },
  beds: 2,
  baths: 2,
  size: "85 sqm",
  badge: { en: "For Rent", km: "សម្រាប់ជួល" },
  features: {
    en: ["Serviced lobby", "City balcony", "Gym access"],
    km: ["ឡប់ប៊ីមានសេវា", "យ៉រមើលទីក្រុង", "ប្រើក្លឹបហាត់ប្រាណ"],
  },
}
```

To update a card:

- Change `title`, `area`, `price`, `beds`, `baths`, and `size`.
- Change `features` for the bullet points.
- Replace the image file in `assets/` and update the `image` path.
- Keep both `en` and `km` text if you want the language switch to stay complete.

## 5. How To Change Telegram / Messenger Links

Open `script.js` and find:

```js
const siteConfig = {
  telegramUrl: "https://t.me/sample_real_estate",
  messengerUrl: "https://m.me/sample.real.estate",
```

Replace these with the real business links.

Examples:

```js
telegramUrl: "https://t.me/your_company_username",
messengerUrl: "https://m.me/your.facebook.page",
```

## Language Switch

The site supports English and Khmer.

Open `script.js` and find:

```js
const translations = {
  en: { ... },
  km: { ... },
};
```

Update the English text inside `en` and the Khmer text inside `km`.

The visitor's selected language is saved in the browser, so the site remembers the choice after refresh.

## Notes

- This is a demo concept, not a live property database.
- The contact form is visual only. A real website needs backend form handling or a CRM integration.
- The Google Map area is a styled placeholder. Replace it with a live map embed during production if needed.
