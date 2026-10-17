# Restaurant / Café Demo Website

Demo website by [Raymelz](https://raymelz.com/) for restaurants, cafés, bakeries, cloud kitchens and caterers.

## Pages
- `index.html`: Home (hero slideshow, signature dishes, menu preview, today's special, reviews, order online)
- `menu.html`: Full menu with category tabs and a veg/non-veg filter
- `about.html`: Our story, timeline, chefs and values
- `gallery.html`: Filterable photo gallery with a full-screen lightbox
- `reservation.html`: Table booking form, opening hours, contact details and map

The header, footer, WhatsApp button and Raymelz demo banner are all added from `js/main.js`, so editing them once updates every page.
The full menu is a data list at the bottom of `menu.html`, so editing a dish or price there updates the page.

## Host on GitHub Pages
1. Create an empty repo, for example `restaurant-demo`.
2. Push the contents of this folder, so that `index.html` sits at the repo root.
3. Go to **Settings → Pages → Deploy from a branch → main / (root) → Save**.
4. The site goes live at `https://<username>.github.io/restaurant-demo/`.

## Making the forms send email (optional)
The booking form currently just shows a confirmation message. To receive real bookings, connect a free form service such as https://web3forms.com.
