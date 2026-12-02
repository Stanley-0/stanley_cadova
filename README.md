# Stanley Braimah · Cardova

My Cardova digital business card: the page my NFC card and QR code open.

<p align="center">
  <img src="qr.svg" alt="QR code for Stanley Braimah's Cardova profile" width="240"><br>
  <strong>Scan to open my profile</strong><br>
  <a href="https://stanley-0.github.io/stanley_cadova/">stanley-0.github.io/stanley_cadova</a>
</p>

- **Founder, Cardova** · Accra, Ghana
- Phone & WhatsApp: +233 20 544 8507
- Email: braimahstanley0@gmail.com
- Cardova: https://cardova-mu.vercel.app/

## Editing

Everything on the page comes from the **YOUR DETAILS** block near the top of the script in `index.html`. Change a value, commit, and the page updates. Leave a field as `""` to hide it.

## Hosting

It's one static file with no build step, so it deploys as-is to Vercel or GitHub Pages. The QR code and `profileUrl` point to the GitHub Pages address above: turn it on in **Settings → Pages** (branch `main`, root folder). If you host it somewhere else instead, change `profileUrl` and regenerate `qr.svg`, then program that same address onto the NFC card.
