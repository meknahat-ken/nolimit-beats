# NO LIMIT BEATS: publish without Netlify

This site is plain files with no server, so it runs free on GitHub Pages.

## Publish (about 5 minutes, no installs)

1. On GitHub, signed in as `meknahat-ken`, click **New repository**. Name it `nolimit-beats`. Choose **Public**, because GitHub Pages is free only for public repositories. Click **Create repository**.
2. On the new repository page, click **uploading an existing file**. Open the unzipped `nolimit-beats` folder, select everything inside it (Ctrl+A, or Cmd+A on Mac), and drag it onto the page. Click **Commit changes**.
3. Click **Settings**, then **Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, and folder to **/ (root)**. Click **Save**.
4. After 1 to 2 minutes the site is live at **https://meknahat-ken.github.io/nolimit-beats/**

Use Chrome or Edge for step 2, because they upload folders reliably.

## Add your beats

1. Open `beats.js` on GitHub (click the file, then the pencil icon). Add one line per beat inside the square brackets, separated by commas. Example:

   `{id:'your-beat',title:'Your Beat Title',genre:'Trap',bpm:140,key:'F# minor',mood:'Dark',tags:['808','dark'],prices:{lease:2500,purchase:6000}},`

   - `id` is lower-case with hyphens and no spaces. It names the two files in steps 2 and 3.
   - `prices` is optional. Leave it out to use the standard lease and purchase prices.
2. Upload the MP3 preview to a folder called `previews`, named `<id>.mp3` (for example `previews/your-beat.mp3`).
3. Upload the cover image to a folder called `covers`, named `<id>.jpg` (for example `covers/your-beat.jpg`). The site shows it automatically. Until it's uploaded, the beat shows without a picture.
4. Click **Commit changes**.

Until a beat is added, the page says "New beats are coming soon."

## Prices and licence terms

- **Standard prices and summaries:** the `LICENSES` table in `index.html`.
- **Per-beat prices:** the `prices` field in `beats.js`.
- **Full licence terms:** `licensing.html`. Your terms are unchanged.
- **Payment details:** the `SITE` block in `index.html`.

## How a sale works

1. The buyer chooses a licence, opens the cart, enters their email, and clicks **Get M-Pesa payment details**.
2. The buyer pays by M-Pesa to Paybill 444174, account number 00633, then clicks **Email my order** and sends the M-Pesa message.
3. You check the payment in M-Pesa and email the licence and files to the buyer.

## If a preview does not play

1. The folder must be named exactly `previews` (plural), and the file exactly `<id>.mp3`, for example `previews/ni-genje.mp3`.
2. Open the file's direct address, for example `https://meknahat-ken.github.io/nolimit-beats/previews/ni-genje.mp3`. If it doesn't play or download, the upload is wrong. Check the folder name and that the file isn't empty.
3. The Spotify player shows only what Spotify has published for the artist. If it stays blank, use the link under it.

## Search (works now, at GitHub's address)

The site address for now is **https://meknahat-ken.github.io/nolimit-beats/**. Search engines index it from there.

1. Open Google Search Console (search.google.com/search-console). Choose **Add property**, then **URL prefix**, and enter `https://meknahat-ken.github.io/nolimit-beats/`.
2. Choose the **HTML file** verification method and download the file Google gives you (its name starts with `google` and ends with `.html`).
3. Upload that file to the top level of the repository, next to `index.html`, then click **Verify** in Search Console.
4. Under **Sitemaps**, enter `sitemap.xml` and click **Submit**.

Search engines can take days to weeks to list a new site. `robots.txt` only takes effect at a domain's root, so on GitHub's address it does nothing; search engines allow everything by default.

## Custom domain (later)

When `nolimitbeats3560.com` is live, the site address changes. The DNS steps are: keep DNS Management ticked, add four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`, and add a **CNAME** for `www` pointing to `meknahat-ken.github.io`. Then, in **Settings → Pages**, enter `nolimitbeats3560.com` as the custom domain, click **Save**, and tick **Enforce HTTPS**. After that, the links in the site, sitemap, and robots file need updating to the new address, and the domain is added to Search Console as a new property.

## Highest-bid licences

Add `bid:true` to a beat in `beats.js` to open its purchase licence to the highest bidder. The purchase price is the minimum bid. Buyers email their bid from the site, and you award the licence to the highest bid. The site doesn't record bids, so keep them in your email.

## Admins

Admins sign in to GitHub, not to the website, because the static site has no login. Each admin needs a GitHub account. Then you add them under **Settings → Collaborators** in the repository. Collaborators can change any file, including prices, licence terms and payment details, so only add people you trust.

## Not included yet

- Automatic checkout, payment confirmation and file delivery. These are manual for now.
- Automatic bid tracking. Bids arrive by email.
