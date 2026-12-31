# VND Converter

A tiny dark-mode web app that turns Vietnamese dong into euros and Polish złoty, both at once. I made it to check prices quickly on my phone.

**Live:** https://vnd-converter.jedrek.dev

## What it does

- Type thousands only: `50` means 50,000 VND
- Shortcut buttons for 50k, 100k, 500k and 1M
- Opens from a saved copy, so it works on slow or no internet
- Fetches fresh rates in the background

## Stack

- Plain HTML, CSS and JavaScript in a single `index.html`, no frameworks or build step
- Service worker for offline use
- `localStorage` for the last known rates
- Rates from [fawazahmed0/exchange-api](https://github.com/fawazahmed0/exchange-api), updated daily
- Hosted on GitHub Pages, DNS on Cloudflare

## Add it to your iPhone

Open the link in Safari, tap **Share**, then **Add to Home Screen**.

## Run it locally

```sh
python3 -m http.server
```

Then open http://localhost:8000.

Rates are indicative mid-market rates. Banks, cards and exchange offices will charge a bit more.
