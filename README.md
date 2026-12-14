# Nesta — Indian Kitchen Website

A responsive, premium-style restaurant landing page with a menu filter and WhatsApp ordering. It is a static website: no backend or database is needed for WhatsApp-based ordering.

## Before publishing (important)

1. Open `script.js`.
2. Replace `91XXXXXXXXXX` with Nesta's WhatsApp number in international format, digits only. Example: `919876543210` (no `+`, spaces or hyphens).
3. Replace the address and opening hours.
4. Check the menu names, prices, descriptions and food photos in the `menuItems` array.
5. Save the file and test the website locally by opening `index.html` in a browser.

If you publish without changing the WhatsApp number, order buttons will show a reminder instead of opening WhatsApp.

## Publish free with Cloudflare Pages (no coding terminal required)

1. Create/sign in to a GitHub account: https://github.com
2. Create a new repository named `nesta-restaurant`.
3. Upload `index.html`, `styles.css`, `script.js` and `README.md` to the repository root.
4. Create/sign in to Cloudflare: https://dash.cloudflare.com
5. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
6. Connect GitHub and select `nesta-restaurant`.
7. For a plain HTML site, choose:
   - Framework preset: **None**
   - Build command: leave blank
   - Build output directory: `/` (or the root directory, depending on the form)
8. Click **Save and Deploy**.
9. Cloudflare will provide a free address similar to `nesta-restaurant.pages.dev`.

## Test the order flow

- Open the deployed website on a phone.
- Tap **Order this item** on any menu card.
- WhatsApp should open with the selected item and price pre-filled.
- The customer reviews the message and presses Send.

## Customisation

- Restaurant details and WhatsApp number: `RESTAURANT` object in `script.js`.
- Menu products: `menuItems` array in `script.js`.
- Colours, spacing and layout: `styles.css`.
- Main page sections: `index.html`.

## Important limitations

- This version uses WhatsApp to receive orders. It does not save orders in a website database, accept card/UPI payments on the site, calculate delivery fees, or provide an admin order dashboard.
- Prices, menu availability, delivery areas, taxes and order confirmation should be confirmed by the restaurant in WhatsApp.
- Food images are illustrative remote images. Replace them with the restaurant's own licensed food photos before commercial use.
- Google Fonts and remote food photos need an internet connection.
- A Cloudflare Pages subdomain is free; a custom `.com` domain usually costs extra.
