# KIVURO WORKS — Website starter

A responsive, bilingual (English/Kiswahili) static website for KIVURO WORKS.

## Included

- `index.html` — complete one-page studio website
- `styles.css` — responsive visual system
- `script.js` — navigation, language switch, price tabs and WhatsApp quote-form behaviour
- `config.js` — editable public contact and social links
- `assets/kivuro-mark.svg` — editable vector mark
- `BUSINESS-STARTING-RATE-CARD.md` — pricing assumptions and commercial safeguards
- `LAUNCH-CHECKLIST.md` — what must be verified before the site is public

## Edit before launch

Open `config.js` and update the phone, email, and social URLs when ready. Do not put passwords, tax PINs, M-Pesa PINs, bank details or other secrets into website files. The payment number is intentionally not shown as a public payment instruction; share payment details only on an approved quotation/invoice and ask the client to verify the recipient name before sending.

The site currently advertises Nyeri Town as the physical production base and Nairobi/remote service coverage. It does not invent a street address or claim that the partner print shop is KIVURO's own office.

## Website behaviour

The quotation form does not submit information to a server and does not store visitor data. It validates the required fields and opens a WhatsApp message addressed to the configured business number. A customer chooses to send the message from WhatsApp. The email and phone links are also available.

The portfolio pieces are clearly described as studio concept studies, not paid client commissions. Replace or supplement them with real work only when the client has granted permission to display it.

## Free hosting plan

Recommended: Cloudflare Pages Free, using a static-site deployment. This site does not require a database, paid subscription, card-based checkout or server-side code in its current form. Keep the GitHub repository as the source-code home, but do not publish this commercial studio website on GitHub Pages: GitHub's published Pages policy excludes free hosting for online business websites primarily directed at commercial activity.

Suggested Cloudflare Pages project name: `kivuro-works`.

For a direct upload, create a Cloudflare account, open **Workers & Pages**, create a **Pages** project using the direct-upload option, and upload the contents of this folder (the files and `assets` folder). Use the generated `*.pages.dev` address initially; a custom domain can be considered after the business earns revenue. Cloudflare's current Free Pages limits include up to 500 builds/month, 20,000 files per site and a 25 MiB maximum individual asset size. This project is far below those limits.

## Important launch checks

1. Confirm the public WhatsApp number and email.
2. Confirm permission to name Hopelane Printers publicly as a production partner.
3. Confirm current trade prices, commission arrangement and reprint/defect responsibility with the print partner.
4. Verify all guide prices against actual supplier rates before accepting any print order.
5. Confirm business-name and trademark availability before formal registration or significant branding spend.
6. Review service scope, delivery promises and any legal, tax or county requirements before publishing final claims.

## Suggested social username

First choice to try consistently across platforms: `@kivuroworks`. If unavailable, try `@kivuroworks_ke`. Availability has not been checked or reserved. Add confirmed URLs to `config.js` after creating the accounts.

## Service-area wording

Physical print production and installation are based in Nyeri Town. Nairobi and clients elsewhere in Kenya can be served for digital work; other physical work outside Nyeri should be accepted only after travel/partner arrangements have been confirmed.
