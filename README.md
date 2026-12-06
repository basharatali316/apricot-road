# Apricot Road Journeys

A website for small-group tours in Gilgit-Baltistan, Pakistan. It offers three trips: Hunza Highlights (9 days), Best of Gilgit-Baltistan (14 days) and K2 Base Camp Trek (22 days).

This is currently a **concept site**. The company name, phone number, email, prices and itineraries are samples. Replace them with real details before taking enquiries.

## Files

- `index.html` is the whole site in one file: page, styles and script.
- `img/` holds the photographs.
- `docs/market-analysis.md` is the market review the trips and prices are based on.

## Editing

- **Trips, itineraries and prices:** edit the `const T=[ ... ]` list near the bottom of `index.html`. Prices are in US dollars, per person, Islamabad to Islamabad.
- **Currency rates:** edit the `const CUR={ ... }` line just below it. The rates are fixed estimates, so update them from time to time.
- **Contact details:** they are in the footer, near the end of the HTML.

## Publishing with GitHub Pages

1. Make the repository public in **Settings → General → Danger Zone → Change visibility**. Free GitHub Pages needs a public repository.
2. In **Settings → Pages**, choose **Deploy from a branch**, then select the branch `main` and the folder `/ (root)`.
3. The site goes live at `https://basharatali316.github.io/apricot-road/`.

To use your own domain, enter it under **Settings → Pages → Custom domain**. Then add these DNS records at your domain registrar:

- `www`: a `CNAME` record pointing to `basharatali316.github.io`
- bare domain: four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`

Turn on **Enforce HTTPS** once it becomes available.

## Photo credits

The photos come from Wikimedia Commons, licensed CC BY-SA 4.0, and are resized from the originals. The credits must stay on the site:

- Rakaposhi from Hunza: Wasif Mehmood Arain
- Passu Cones: Musab243
- Deosai Plains: Syed Muhammad Zain
- K2 from Concordia: Sallahuddin shah
- Autumn in Hunza Valley: Ghezwan274
- Shigar Fort: Furqanlw
