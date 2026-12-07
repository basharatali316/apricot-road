# Skarduo: Skardu guides & tours

A website where travellers find and request local guides in Skardu, Shigar, Khaplu, the Baltoro (K2) and Hunza. Three small-group tours are offered as a second option.

**Concept site.** All eight guides are SAMPLE profiles of invented people. Replace them with real guides' details, photos and written consent before going live. The contact details, prices and terms are also samples.

## Pages

- `index.html`: home page, where travellers find a guide, read how it works and apply to become a guide
- `guide.html#<id>`: one profile page for every guide, for example `guide.html#ali-hassan`, with a request form
- `tours.html`: the three tours, with full itineraries and a price tool
- `js/site.js`: guide data and shared code
- `css/site.css`: shared styles for the home and guide pages

## Switching on requests and WhatsApp

Open `js/site.js` and change the two settings at the top:

- `FORM_ENDPOINT`: your Formspree form address, for example `https://formspree.io/f/abcd1234`. Requests and guide applications will then be emailed to you.
- `WHATSAPP`: your number in international format, digits only, for example `923001234567`. This adds a "Send on WhatsApp" button.

## Adding or editing a guide

Edit the `GUIDES` list in `js/site.js`. Each guide has:

- `id`: the profile web address
- `name`, `area` and `base`
- `types` and `langs`: interests and languages
- `years`: years guiding
- `rate`: day rate in US$
- `max`: largest group size
- `line`: a one-line summary
- `bio`
- `days`: a list of `[title, description, hours or days, 1 if multi-day]`

## Publishing with GitHub Pages

1. Make the repository public in **Settings → General → Danger Zone → Change visibility**. Free GitHub Pages needs a public repository.
2. In **Settings → Pages**, choose **Deploy from a branch**, then select the branch `main` and the folder `/ (root)`.
3. The site goes live at `https://basharatali316.github.io/apricot-road/`.

To use your own domain, enter it under **Settings → Pages → Custom domain**. Then add these DNS records at your domain registrar:

- `www`: a `CNAME` record pointing to `basharatali316.github.io`
- bare domain: four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`

Turn on **Enforce HTTPS** once it becomes available.

## Photo credits

Upper Kachura Lake: Hammadnasim. Manthal Buddha Rock: Sadianq. Shangrila Resort: Abdul mouid. Katpana Desert: Imtiyaz Ali (CC BY-SA 3.0).

The photos come from Wikimedia Commons, licensed CC BY-SA 4.0, and are resized from the originals. The credits must stay on the site:

- Rakaposhi from Hunza: Wasif Mehmood Arain
- Passu Cones: Musab243
- Deosai Plains: Syed Muhammad Zain
- K2 from Concordia: Sallahuddin shah
- Autumn in Hunza Valley: Ghezwan274
- Shigar Fort: Furqanlw
