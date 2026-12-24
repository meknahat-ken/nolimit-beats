# NOLIMIT BEATS: publish without Netlify

This site is plain files with no server, so it runs free on GitHub Pages.

## Publish (about 5 minutes, no installs)

1. On GitHub, signed in as `meknahat-ken`, click **New repository**. Name it `nolimit-beats`. Choose **Public**, because GitHub Pages is free only for public repositories. Click **Create repository**.
2. On the new repository page, click **uploading an existing file**. Open the unzipped `nolimit-beats` folder, select everything inside it (Ctrl+A, or Cmd+A on Mac), and drag it onto the page. Click **Commit changes**.
3. Click **Settings**, then **Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, and folder to **/ (root)**. Click **Save**.
4. After 1 to 2 minutes the site is live at **https://meknahat-ken.github.io/nolimit-beats/**

Use Chrome or Edge for step 2, because they upload folders reliably.

## Add your beats before selling

1. Upload your MP3 previews into a folder called `previews`, and your cover images into a folder called `covers`.
2. Open `index.html` on GitHub, click the pencil icon, and find `const BEATS=[];`. Put one entry per beat between the square brackets, separated by commas:

   `{id:'b1',title:'Your Title',genre:'Trap',bpm:140,key:'F# minor',mood:'Dark',tags:['808','dark'],cover:'covers/your-title.jpg',file:'previews/your-title.mp3'}`

3. Click **Commit changes**.

Until a beat is added, the page says "New beats are coming soon."

## Prices and licence terms

- **Prices and short summaries:** the `LICENSES` table in `index.html`.
- **Full licence terms:** `licensing.html`. The terms are unchanged from your current version. Edit this file to change them.
- **Payment details:** the `SITE` block in `index.html` (`paybill: '444174'`, `account: '00633'`, `payee: 'G STAR'`).

## How a sale works

1. The buyer chooses a licence, opens the cart, enters their email, and clicks **Get M-Pesa payment details**.
2. The buyer pays by M-Pesa to Paybill 444174, account number 00633, then clicks **Email my order** and sends the M-Pesa message.
3. You check the payment in M-Pesa and email the licence and files to the buyer.

## Not included yet

- **Admin accounts** (three logins, with the option to add more). A public site can't store passwords safely. Admin logins need a sign-in service.
- **Automatic checkout and file delivery.** Payment confirmation and delivery are manual for now.

## Notes

- The repository must be public for free GitHub Pages. These files contain no passwords or keys.
- Open the live link on a phone and on a laptop before you share it. Check the beat list, the licence page, and the cart.
