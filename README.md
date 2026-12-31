# Worker Bee Ceramics

A small website for showing ceramics. People email to ask about a piece, and no payment happens on the site.

## Fill these in before you share the site

- [ ] Prices, dimensions, materials and care notes for each piece, in `products.json`
- [ ] The names and descriptions, which were written from the photos alone
- [ ] Your words, and a photo of you if you like, in `about.html`
- [ ] Shipping, pickup and returns, in `shipping.html`

Search the files for `[TO FILL IN` to find every gap. On a piece's page, unfinished details are hidden. A piece with no price says "Ask for price". On the About and Shipping pages, the gaps are visible to visitors.

## What each file does

```
index.html        Shop page
piece.html        Page for a single piece (one file serves them all)
about.html        About page
shipping.html     Shipping and returns page
products.json     Every piece: edit this to add, change or sell one
css/style.css     Colors, type and layout
js/site.js        Your email address and Instagram link
js/shop.js        Photo grid and filter
js/piece.js       Single-piece page
images/pieces/    Photos of pieces
images/site/      Opening photo, icon and link-preview image
fonts/            The two typefaces and their licenses
```

## Put the files on GitHub

1. Open your repository on github.com.
2. Choose **Add file**, then **Upload files**.
3. Open this folder on your computer, select everything **inside** it, and drag it into the browser window. `index.html` must sit at the top level of the repository, not inside another folder.
4. Choose **Commit changes**.

`.nojekyll` is a hidden file, so it may not be selected. The site works without it.

## Turn on GitHub Pages

1. In the repository, open **Settings**, then **Pages**.
2. Under **Build and deployment**, set the source to **Deploy from a branch**.
3. Pick the `main` branch and the `/ (root)` folder, then **Save**.
4. Wait a minute or two, then refresh. The address appears at the top of the page.

**To use workerbeeceramics.com:** you need to own the domain. Enter it under **Custom domain** on the same settings page, then follow GitHub's instructions for the DNS records at the company where you bought it. Turn on **Enforce HTTPS** when it becomes available.

**GitHub's rules:** GitHub Pages may not be used to run an online business or e-commerce site. This site takes no payments, but it does list prices, and GitHub does not say exactly where the line is. To avoid the question, use another host (see the end of this file).

## See it on your computer first

Double-clicking `index.html` will not show the pieces, because browsers block pages opened that way from reading `products.json`. Instead:

1. Open Terminal and type `cd ` (with a space), drag this folder onto the window, and press Return.
2. Type `python3 -m http.server 8000` and press Return. If your Mac offers to install developer tools, accept.
3. Go to `http://localhost:8000` in your browser. Press Control and C in Terminal to stop.

## Add a piece

1. Put its photos in `images/pieces/`. Use lowercase names with no spaces, such as `green-mug-1.jpg`.
2. In `products.json`, copy an entry from its `{` to its matching `}` and paste it into the list. Put a comma between entries, but none after the last.
3. Change the details:

| Field | What to write |
| --- | --- |
| `id` | A short, unique name with no spaces, such as `green-mug`. It becomes the link, so don't change it later. |
| `price` | A number without a dollar sign, such as `48`. Use `null` to show "Ask for price". |
| `status` | `available`, `reserved` or `sold` |
| `category` | Reuse the exact spelling to group pieces. A new category adds its own filter button. |
| `care` | What is true for food, dishwasher and microwave |
| `photos` | One line per photo; the first is the main one. `width` and `height` are the photo's size in pixels. `alt` describes it for people who can't see it. |
| `dateAdded` | Year-month-day, such as `2027-01-15`. Newer pieces appear first. |
| `paymentLink` | Not used. Leave it empty. |

If the pieces vanish after an edit, there is probably a missing comma or quotation mark. Paste the file into jsonlint.com to find it.

## Mark a piece sold

Change its status in `products.json` to `"status": "sold"` and commit. It moves to the end of the shop with a "Sold" label, and its email button goes away. Its link keeps working.

## Photos

- Save as JPG, about 1600 pixels on the longest side, and under 400 KB. iPhone HEIC files don't work in most browsers.
- **Remove the location first.** Phone photos can contain the GPS position where they were taken. In Photos on a Mac, use **File > Export > Export Photos** and leave **Location Information** unticked. The photos already here have been cleaned. Don't upload the originals.

## Add Instagram

In `js/site.js`, change `links: []` to:

```js
links: [{ label: "Instagram", url: "https://www.instagram.com/yourname/" }]
```

## Move to another host

These are plain files, so any static host works, including Cloudflare Pages and Netlify. Connect your GitHub repository there, leave the build command empty, and set the output folder to the top level. Then point your domain at the new host.

If the web address changes, replace `https://workerbeeceramics.com/` near the top of each `.html` file. The picture shown when someone shares a link depends on it. Every shared link shows the same picture, including links to single pieces.
