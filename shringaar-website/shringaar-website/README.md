# Shringaar – The Royal Jewels website

A simple 3-page website (Home, Product, About). Every order button opens WhatsApp with the product already typed in the message.

## 1. Before you go live (5 minutes)

Open these files in any text editor (Notepad, TextEdit, or VS Code):

- **js/config.js** – add your WhatsApp number (e.g. `919876543210`), email, and shipping line.
- **js/products.js** – add prices (e.g. `price: "₹2,499"`) and edit names and descriptions.
- **about.html** – replace the line in [square brackets] with Deepika's story.
- **images/** – replace the photos with your original, high-quality photos (keep the same file names, or update them in products.js).

### Adding a new product
1. Put the photo in the `images` folder, e.g. `images/green-kundan.jpg`.
2. In `js/products.js`, copy one `{ ... },` block, paste it at the end of the list and change the details.
3. Re-upload the site. The product appears on the Home page and gets its own page automatically.

## 2. Put it on GitHub

1. Sign up at https://github.com.
2. Click **+ → New repository**, name it `shringaar-website`, choose **Public**, and click **Create repository**.
3. Click **uploading an existing file**, drag in everything inside this folder (index.html, about.html, product.html, and the css, js and images folders), then click **Commit changes**.

## 3. Go live with Netlify

1. Sign up at https://app.netlify.com using **Sign up with GitHub**.
2. Click **Add new site → Import an existing project → GitHub**, and pick `shringaar-website`.
3. Leave the build settings empty and click **Deploy**.
4. In a minute your site is live at an address like `shringaar-xyz.netlify.app`. You can rename it under **Site configuration → Change site name**.

From now on, whenever you change a file on GitHub (edit it or upload a new version), Netlify updates the live site automatically.

## 4. Your own domain (optional)

Buy a domain such as `shringaarjewels.in` from GoDaddy, Hostinger or Namecheap. In Netlify, go to **Domain management → Add a domain** and follow the steps it shows. Netlify also adds a free HTTPS certificate.

## 5. Turn on the AI outfit stylist

The "Match my outfit" chat on the Home page uses Claude, an AI model by Anthropic. It only recommends pieces from your `js/products.js` list, so keep that list up to date with good descriptions (colour, size, style, occasion).

The AI part runs on Netlify's servers (the `netlify` folder), which keeps your API key secret. **It only works when the site is deployed from GitHub** (step 3), not with drag-and-drop.

1. Create an account and an API key at Anthropic's developer console (start at https://docs.claude.com/en/api/overview).
2. Set a monthly spending limit in the console so costs stay under control. Each chat message costs a small amount.
3. In Netlify, open your site → **Site configuration → Environment variables → Add a variable**.
   - Key: `ANTHROPIC_API_KEY`
   - Value: your API key
4. Go to **Deploys → Trigger deploy → Deploy site**.

Until the key is added (or if the AI is ever unavailable), the chat automatically shows a "Send outfit on WhatsApp" button instead, so customers are never stuck.

To hide the AI chat completely, set `stylistEnabled: false` in `js/config.js`.

## 6. Launch checklist

- [ ] `js/config.js`: WhatsApp number, email, address, hours (and GSTIN / Udyam when you have them)
- [ ] `js/products.js`: prices
- [ ] `contact.html`: your delivery cut-off time and returns policy (replace the [square brackets])
- [ ] `about.html`: Deepika's story
- [ ] Test every "Order on WhatsApp" button from your phone


