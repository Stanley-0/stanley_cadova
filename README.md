# Stanley Braimah · Cardova

My Cardova digital business card: the page my NFC card and QR code open.

<p align="center">
  <img src="qr.svg" alt="QR code for Stanley Braimah's Cardova profile" width="240"><br>
  <strong>Scan to open my profile</strong><br>
  <a href="https://stanleycadova.vercel.app/">stanleycadova.vercel.app</a>
</p>

- **Founder, Cardova** · Accra, Ghana
- Phone & WhatsApp: +233 20 544 8507
- Email: braimahstanley0@gmail.com
- Cardova: https://cardova-mu.vercel.app/

## Editing

Everything on the page comes from the **YOUR DETAILS** block near the top of the script in `index.html`. Change a value, commit, and the page updates. Leave a field as `""` to hide it.

## Hosting

It's one static file with no build step, so it deploys as-is to Vercel or GitHub Pages. Live at **https://stanleycadova.vercel.app/**, deployed by Vercel from the `main` branch. The QR code above, `profileUrl` in the details block and the NFC card all point to that address. If the address ever changes, update `profileUrl`, regenerate `qr.svg` and reprogram the card.
