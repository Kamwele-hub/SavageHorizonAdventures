# Savage Horizon Adventures: tour website

A static website (plain HTML, CSS and JavaScript, no build step) for **Savage Horizon Adventures Limited**.
It uses the brand colours, logo and header from the brand guidelines.

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Hero, quick trip finder, featured destinations, how it works |
| Destinations | `destinations.html` | 15 East African destinations, filters, detail pop-up |
| Experiences | `experiences.html` | Kinds of trips on offer |
| **Book a trip** | `book.html` | Trip planner: destinations, nights, hotels, price calculator, driving time, OpenStreetMap route |
| About us | `about.html` | Company story and values |
| Contact and FAQ | `contact.html` | Contact form (email or WhatsApp) and common questions |

Navigation: the top bar has the menu button, Home and Book a trip. The menu button slides the sidebar in, with every page.

## Run it on your computer (VS Code)

1. Install **VS Code** and the **Live Server** extension (VS Code will suggest it when you open the folder).
2. Open this folder in VS Code (`File > Open Folder`).
3. Right-click `index.html` and choose **Open with Live Server**.

Opening `index.html` by double-clicking also works, but Live Server is better (auto-reload).
You need an internet connection for the map tiles, route lookup and Google Fonts.

## Put it on GitHub, then clone it

```bash
cd savage-horizon-website
git init
git add .
git commit -m "Initial commit: Savage Horizon website"
git branch -M main
# create an empty repository on github.com first (no README), then:
git remote add origin https://github.com/YOUR-USERNAME/savage-horizon-website.git
git push -u origin main
```

Clone it anywhere (this is the step for your VS Code machine):

```bash
git clone https://github.com/YOUR-USERNAME/savage-horizon-website.git
cd savage-horizon-website
code .
```

### Publish it free with GitHub Pages
Repository **Settings > Pages > Build and deployment**: Source *Deploy from a branch*, Branch `main`, folder `/ (root)`.
Your site appears at `https://YOUR-USERNAME.github.io/savage-horizon-website/`. All links are relative, so it works in a sub-folder.

## Things to change before going live

All in **`assets/js/data.js`**:

1. **Company contact details**: `company.email`, `phone`, `whatsapp`, `address`, `licence`. These are placeholders.
   (The address and opening hours are also written in plain text in `contact.html`.)
2. **Prices**. Every price is a *sample figure in US dollars*: park fees (`fee`), hotel rates (`hotels[].rate`, per room per night),
   mountain crew costs (`service`), vehicle costs (`transport`), extras and the exchange rate (`currency.kesPerUsd`).
   Replace them with real KWS/TANAPA fees and your hotel contract rates. **Hotel names are made-up placeholders**, replace them with the lodges you actually use.
3. **Destinations**: add, remove or edit entries. Each has coordinates (`lat`, `lng`), nights range, fees, hotels and text.
   Coordinates mark the park entry point; the route snaps to the nearest road.
4. **Photos**: the destination pictures are illustrations drawn in code. To use real photos, add a file to `assets/img/`
   and set `image: "assets/img/mara.jpg"` on the destination. The home hero is `assets/img/hero-scene.svg`.
5. **Seasonal pricing**: `season.highMonths` and `season.highMultiplier` (hotels are 25% dearer in the busy months).

## How the planner works

* **Price** = hotels (rate x rooms x nights x season) + park fees (per adult per day, children half) + mountain crew (treks) + vehicle (distance x per-km rate + days x daily rate, one vehicle per 6 guests) + extras.
  Logic: `assets/js/engine.js`.
* **Route and driving time**: `assets/js/route.js` calls the public **OSRM** server (OpenStreetMap road data) and draws the route with **Leaflet** on OpenStreetMap tiles.
  Times get a 15% allowance for park tracks and stops. If the service is unreachable, the page falls back to a straight-line estimate and says so.
* The OSRM demo server and OpenStreetMap's tile server are for light use. For a busy live site, use a paid or self-hosted
  routing service and tile provider, and change `OSRM_URL` in `route.js` and the tile URL in `book.js`.
* **Sending a request**: there is no server. The request opens WhatsApp or the visitor's email app with the full trip details filled in,
  and can be printed or saved as a PDF. To store bookings automatically later, connect the form to a service such as Formspree,
  EmailJS, or your own backend (the message text is built in `buildMessage()` in `book.js`).

## Project layout

```
index.html  destinations.html  experiences.html  book.html  about.html  contact.html
assets/
  css/styles.css          all styling and brand colour variables
  js/data.js              company details, destinations, hotels, prices   <- edit this
  js/engine.js            cost calculator and itinerary builder
  js/route.js             road routing (OSRM / OpenStreetMap)
  js/art.js               illustrated destination posters
  js/layout.js            top bar, sliding sidebar menu, footer (shared by all pages)
  js/book.js  home.js  destinations.js  experiences.js  contact.js
  img/                    logo, header, hero scene, favicon
```

## Brand

Colours: Savage Forest `#0E3B2E`, Sunset Ember `#E8651A`, Horizon Gold `#F6B731`, Savanna Sand `#F5E9D2`, Kilimanjaro Clay `#A8421B`, Midnight Bush `#17201C`.
Fonts: Anton (headlines) and Poppins (text), loaded from Google Fonts (free, open licence). Tagline: *Beyond Every Horizon*.

## Before launch checklist

- [ ] Real contact details, licence number and prices in `data.js`
- [ ] Real hotel names and, ideally, real photos
- [ ] Check park fees, visa and health wording in `contact.html` against official sources
- [ ] Test the booking flow on a phone
- [ ] Consider a privacy notice and booking terms page
