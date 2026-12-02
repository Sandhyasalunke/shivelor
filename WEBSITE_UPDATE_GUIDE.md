# Shivelor Website — Update Guide

This guide shows you how to update your Shivelor website yourself:
add artwork, change photos, add collections, edit text and publish.

You do **not** need to be a developer. You only ever edit **two files** and
add photos to **folders**.

---

## Contents

1. [What is inside your website folder](#1-what-is-inside-your-website-folder)
2. [Preview the website on your computer](#2-preview-the-website-on-your-computer)
3. [Add your WhatsApp number and email (do this first)](#3-add-your-whatsapp-number-and-email-do-this-first)
4. [Photos: format, size and file names](#4-photos-format-size-and-file-names)
5. [Add the homepage photos and collection covers](#5-add-the-homepage-photos-and-collection-covers)
6. [Add a new artwork to a collection](#6-add-a-new-artwork-to-a-collection)
7. [Replace a photo](#7-replace-a-photo)
8. [Remove an artwork](#8-remove-an-artwork)
9. [Add a new collection](#9-add-a-new-collection)
10. [Change the words on the website](#10-change-the-words-on-the-website)
11. [Save your changes to GitHub](#11-save-your-changes-to-github)
12. [Publish the website online](#12-publish-the-website-online)
13. [If something goes wrong](#13-if-something-goes-wrong)

---

## 1. What is inside your website folder

```
shivelor/
│
├── index.html                ← Homepage            (don't edit)
├── collection.html           ← Collection pages    (don't edit)
├── contact.html              ← Contact page        (don't edit)
│
├── content/                  ← ★ THE TWO FILES YOU EDIT ★
│   ├── site-settings.js      ← WhatsApp, email, and all the website text
│   └── catalogue.js          ← Your collections and artworks
│
├── images/                   ← ★ WHERE YOUR PHOTOS GO ★
│   ├── site/                 ← Homepage photos (hero.jpg, philosophy.jpg)
│   └── collections/
│       ├── lippan-art/       ← Lippan Art photos
│       ├── blooming-bouquets/
│       ├── little-keepsakes/
│       ├── gifts-for-him/
│       ├── gifts-for-her/
│       ├── art-and-paintings/
│       ├── creative-projects/
│       └── coming-soon/
│
├── assets/                   ← Design files (don't edit)
│   ├── css/styles.css        ← Colours, fonts, layout
│   ├── js/site.js            ← Builds the pages from your two content files
│   └── favicon.svg           ← Small icon in the browser tab
│
└── WEBSITE_UPDATE_GUIDE.md   ← This guide
```

**The simple rule:**

| You want to change…                      | Open this                     |
| ---------------------------------------- | ----------------------------- |
| WhatsApp number, email, Instagram        | `content/site-settings.js`    |
| Any text on the homepage or other pages  | `content/site-settings.js`    |
| Collections and artworks                 | `content/catalogue.js`        |
| Photos                                   | the folders inside `images/`  |

Every page is built automatically from these two content files. When you add
a collection in `catalogue.js`, it appears on the homepage, in the menu, in
the footer, and gets its own page. You don't edit anything else.

Each image folder has a small note called `_PUT-PHOTOS-HERE.txt` that
explains what goes in it. You can leave that note there; it is harmless.

---

## 2. Preview the website on your computer

You don't need to install anything. There is **no build step**.

**Easiest way:**

1. Open your `shivelor` folder in your file manager.
2. Double-click **`index.html`**.
3. The website opens in your web browser.

**After every change:** save the file, then go back to the browser and press
**F5** (or **Ctrl + R**) to refresh. On a Mac, press **Cmd + R**.

> **Tip:** If a change doesn't appear, do a "hard refresh":
> **Ctrl + Shift + R** (Windows/Linux) or **Cmd + Shift + R** (Mac).

**Alternative, using a small local server.** Use this if you prefer, or if
something behaves oddly when you double-click. Open a terminal in the
`shivelor` folder and run:

```bash
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser. Press **Ctrl + C** in the
terminal to stop it.

### The "Setup checklist" box (only you can see it)

When you preview the site on your own computer, a small box appears in the
bottom-left corner:

> ⚙ Setup checklist · 4 to do

Click it to see what is still missing, such as:

- your WhatsApp number or email,
- the example artworks that still need replacing,
- **every photo the website is looking for but cannot find**, with the exact
  folder and file name it expects.

When everything is in place it turns green:
**✓ All photos found & contact details set**.

This box **never appears on the live website**. Visitors don't see it.

Photo spaces that are still empty also show a soft placeholder with
**"ADD PHOTO"** and the exact path, for example
`images/collections/lippan-art/cover.jpg`. On the live website, visitors see
"Photograph coming soon" instead.

---

## 3. Add your WhatsApp number and email (do this first)

1. Open **`content/site-settings.js`**.
2. Near the top, find this part:

   ```js
   contact: {
     whatsapp: "",
     email: "",
     instagram: "",
   },
   ```

3. Type your details **between the quote marks**:

   ```js
   contact: {
     whatsapp: "+91 98765 43210",
     email: "hello@yourdomain.com",
     instagram: "yourinstagramname",
   },
   ```

   *(These are made-up examples. Use your real details.)*

   - **WhatsApp:** include the country code (+91 for India). Spaces and the +
     sign are fine. If you type only a 10-digit mobile number, the website
     adds +91 automatically.
   - **Email:** your full email address.
   - **Instagram:** optional. Write your username **without** the @. Leave it
     as `""` to hide Instagram from the website.

4. Save the file, then refresh the website.

**What this changes automatically:**

- the round WhatsApp button and email icon at the top of every page,
- the WhatsApp and Email buttons in the phone menu,
- the "Enquire" button on every artwork,
- the "Ask on WhatsApp" and "Email Us" buttons on collection pages,
- the Contact page and the Commissions section,
- the "Atelier Contact" column in the footer,
- the "Notify Me" button in the Collector's Circle.

### The message visitors send you

When a visitor taps a WhatsApp or email button, a message is already typed for
them. You can change the wording in the same file, in the `messages:` section:

```js
messages: {
  general:    "Hello Shivelor! I’d love to know more about your handmade creations.",
  collection: "Hello Shivelor! I’d love to know more about your {collection} collection.",
  artwork:    "Hello Shivelor! I’m interested in “{artwork}” from your {collection} collection. Could you share more details?",
  commission: "Hello Shivelor! I’d like to discuss a custom commission.",
  emailSubject: "Enquiry from the Shivelor website",
},
```

`{artwork}` and `{collection}` are replaced automatically with the real names,
so you always know which piece the customer is asking about. Keep those words
in curly brackets exactly as they are.

---

## 4. Photos: format, size and file names

### Format

| Use             | When                                                 |
| --------------- | ---------------------------------------------------- |
| **.jpg** ✅     | Best for photos of artwork. Use this almost always.  |
| .webp           | Also fine. Smaller files, same quality.              |
| .png            | Only for logos or graphics with transparent parts.   |

Phone photos are usually `.jpg` or `.jpeg` already. iPhone `.heic` photos do
**not** work on websites. Change your iPhone camera to "Most Compatible"
(Settings → Camera → Formats), or convert them to JPG first.

### Size

Phone photos are often 3–8 MB each, which makes a website slow on mobile data.
Before adding a photo, make it smaller:

- **Longest side:** about **1600–2000 pixels**
- **File size:** ideally **under 500 KB**

A free, simple tool is **https://squoosh.app**. Drop the photo in, choose
"MozJPEG", set the width to about 1600, then download.

### File names: these rules matter

1. **Use only lowercase letters, numbers and hyphens (-).**
2. **No spaces.** Use a hyphen instead.
3. **The name in the folder must match the name you type in the file
   *exactly*, including capital letters and the ending.**
   `Peacock.JPG` and `peacock.jpg` are **different** files to a website.

| ✅ Good                    | ❌ Avoid                     |
| -------------------------- | --------------------------- |
| `peacock-mandala.jpg`      | `Peacock Mandala.jpg`       |
| `rose-bouquet-red.jpg`     | `IMG_20251203_142233.jpg`   |
| `diwali-hamper-2026.jpg`   | `diwali hamper (1).JPG`     |

> **Tip:** On Windows, file endings like `.jpg` may be hidden. To show them, in
> File Explorer click **View → Show → File name extensions**.

### Will my artwork be cropped?

- **Artwork photos on collection pages: never cropped.** Each photo is shown
  whole, at its own shape (tall, wide or square). Clicking a photo opens a
  larger view, also uncropped.
- **The homepage photos and collection *cover* photos** sit in fixed-shape
  frames so the design stays neat. Choose a photo where the important part is
  near the middle. You can also tell the website which part to keep visible
  (see "Focus" in section 5).

---

## 5. Add the homepage photos and collection covers

### Homepage photos

Put these two photos in **`images/site/`**:

| File name           | Where it appears                                          | Best shape               |
| ------------------- | --------------------------------------------------------- | ------------------------ |
| `hero.jpg`          | Large framed photo at the top of the homepage            | Landscape (about 5 : 4)  |
| `philosophy.jpg`    | Tall photo in the "More than just art" section           | Portrait (about 4 : 5)   |

That's all. If you use exactly these names, nothing needs editing.

To use different file names, open `content/site-settings.js` and change these
lines:

```js
image: "images/site/hero.jpg",          // in the hero section
image: "images/site/philosophy.jpg",    // in the philosophy section
```

### Collection cover photos

Each collection's card on the homepage shows a **cover photo**. Save it as
**`cover.jpg`** inside that collection's folder:

```
images/collections/lippan-art/cover.jpg
images/collections/blooming-bouquets/cover.jpg
images/collections/little-keepsakes/cover.jpg
… and so on for each collection
```

The card frame is landscape on computers and square on phones, so a photo
with the artwork in the centre works best.

> If a collection has no `cover.jpg` yet, its card automatically uses the
> **first artwork photo** in that collection instead.

### Focus: choose which part of a photo stays visible

If the top of a photo gets cut off, add a "focus". For a collection cover,
open `content/catalogue.js` and add a `coverFocus` line under `cover`:

```js
cover: "cover.jpg",
coverFocus: "center top",
```

For the homepage photos, change `imageFocus` in `content/site-settings.js`.

Allowed values: `"center"`, `"top"`, `"bottom"`, `"left"`, `"right"`, or a
mix such as `"center top"` or `"left bottom"`.

### Your logo (optional)

The logo currently shows the word "Shivelor" in a cream box, as in the
design. To use a logo image instead:

1. Save it as `images/site/logo.png`.
2. In `content/site-settings.js`, under `brand:`, change
   `logoImage: "",` to `logoImage: "images/site/logo.png",`

---

## 6. Add a new artwork to a collection

**Example:** you made a new Lippan art piece called "Peacock Mandala".

### Step 1: Save the photo in the right folder

Rename the photo `peacock-mandala.jpg` and put it in:

```
images/collections/lippan-art/
```

### Step 2: Add the artwork to the catalogue

1. Open **`content/catalogue.js`**.
2. Find the Lippan Art collection. It starts with `id: "lippan-art",`.
3. Find its `artworks: [` line. The artworks are listed below it.
4. Add your artwork **inside** the square brackets `[ ]`, as a new block:

```js
  {
    id: "lippan-art",
    name: "Lippan Art",
    tag: "Mural Art",
    description: "Traditional clay relief & convex mirror work …",
    cover: "cover.jpg",
    artworks: [

      {
        title: "Peacock Mandala",
        image: "peacock-mandala.jpg",
        description: "Clay relief with hand-set mirrors in a peacock motif.",
        details: "18 inch · Clay & mirror on MDF",
      },

    ],
  },
```

What each line means:

| Line            | What to write                                                       | Required? |
| --------------- | ------------------------------------------------------------------- | --------- |
| `title`         | The artwork's name                                                  | Yes       |
| `image`         | The photo's file name, **just the name**, not the folder            | Yes       |
| `description`   | One or two sentences about it                                       | Optional  |
| `details`       | Short facts: size, materials, price ("Price on request", "₹4,500"…) | Optional  |

Optional lines can be left as `""` or deleted.

> You only write the file name (`peacock-mandala.jpg`). The website knows to
> look inside `images/collections/lippan-art/` because the artwork is in the
> Lippan Art collection.

### Step 3: Check the commas and brackets

Every artwork block:

- starts with `{`
- ends with `},`, a closing bracket **and a comma**
- has each line end with a comma

To add several artworks, put the blocks one after another:

```js
    artworks: [
      {
        title: "Peacock Mandala",
        image: "peacock-mandala.jpg",
        description: "",
        details: "18 inch",
      },
      {
        title: "Sun Mirror Mural",
        image: "sun-mirror-mural.jpg",
        description: "",
        details: "24 inch",
      },
    ],
```

### Step 4: Save and refresh

Save `catalogue.js`, refresh the browser and open **Collections → Lippan Art**.
Your artwork appears with its photo, name, details and an **Enquire** button.

**Order:** artworks appear in the same order as in the file, the first one
in the top-left. To move an artwork, cut its whole `{ … },` block and paste
it in a different place in the list.

### Replace the example artworks

Right now the Lippan Art collection has three placeholders between the lines
`▼ EXAMPLES` and `▲ EXAMPLES END`. They are called "Example Lippan Piece 1, 2
and 3". Delete them (see section 8) or change them into your real artworks.

---

## 7. Replace a photo

**Option A: keep the same file name (easiest)**

1. Rename your new photo to exactly the same name as the old one, for example
   `peacock-mandala.jpg`.
2. Copy it into the same folder and choose **Replace** when asked.
3. Refresh the browser. If the old photo still shows, press
   **Ctrl + Shift + R** (Mac: **Cmd + Shift + R**).

You don't need to edit any file.

**Option B: use a new file name**

1. Put the new photo in the folder, for example `peacock-mandala-v2.jpg`.
2. In `content/catalogue.js`, change the `image:` line of that artwork:
   `image: "peacock-mandala-v2.jpg",`
3. Save, refresh, then delete the old photo from the folder.

---

## 8. Remove an artwork

1. Open `content/catalogue.js`.
2. Find the artwork's block, from its `{` down to its `},`:

   ```js
      {
        title: "Peacock Mandala",
        image: "peacock-mandala.jpg",
        description: "…",
        details: "…",
      },
   ```

3. Select the whole block, including the `{` and the `},`, and delete it.
4. Save and refresh.
5. *(Optional)* Delete the photo from `images/collections/lippan-art/`.

If a collection has **no** artworks, its page shows a friendly message
("New pieces are being photographed") with WhatsApp and email buttons.

---

## 9. Add a new collection

**Example:** you want to add a collection called "Resin Art".

### Step 1: Create the photo folder

Inside `images/collections/`, create a new folder named **`resin-art`**.

The folder name is the collection's **id**. Rules for the id:

- lowercase letters, numbers and hyphens only (no spaces, no `&`),
- different from every other collection.

| Collection name       | id / folder name       |
| --------------------- | ---------------------- |
| Resin Art             | `resin-art`            |
| Wedding Gifts         | `wedding-gifts`        |
| Art & Paintings       | `art-and-paintings`    |

### Step 2: Add photos to the folder

- `cover.jpg`, the card photo for the homepage
- one photo per artwork, for example `ocean-tray.jpg`, `floral-coaster-set.jpg`

### Step 3: Add the collection to the catalogue

1. Open `content/catalogue.js`.
2. Copy an existing collection block. The easiest is one with no artworks,
   such as "Gifts for Her". Copy from its `{` down to its `},`.
3. Paste it where you want the new collection to appear in the list.
4. Change the details:

```js
  /* ------------------------------------------------------------------ */
  {
    id: "resin-art",
    name: "Resin Art",
    tag: "Handpoured",
    description: "Glossy handpoured resin trays, coasters and keepsakes in ocean and floral tones.",
    cover: "cover.jpg",
    artworks: [
      {
        title: "Ocean Wave Tray",
        image: "ocean-tray.jpg",
        description: "",
        details: "12 × 8 inch",
      },
    ],
  },
```

| Line            | Meaning                                                                   |
| --------------- | ------------------------------------------------------------------------- |
| `id`            | Same as the folder name. Also used in the page address.                   |
| `name`          | The name visitors see                                                     |
| `tag`           | The small label on the card photo (e.g. "Mural Art")                      |
| `description`   | Shown on the homepage card and at the top of the collection page          |
| `cover`         | The cover photo file name (usually `cover.jpg`)                           |
| `artworks`      | The list of artworks (can be empty: `artworks: [ ],`)                     |

### Step 4: Save and refresh

The new collection appears automatically in all of these places:

- as a card on the homepage, in "Explore Our Creations",
- in the **Collections** menu at the top,
- in the phone menu,
- in the "Artisan Collections" list in the footer,
- in the collection buttons on every collection page,
- as its own page: `collection.html?id=resin-art`.

You don't edit anything else.

> **Layout tip:** the homepage shows 4 cards per row on computers and 2 per row
> on phones. With 8 collections (as now), every row is full. With 9, the last
> row has one card on its own. That is fine, but 8, 10 or 12 look the
> tidiest.

### More collection options

- **Reorder collections:** move whole collection blocks up or down in
  `catalogue.js`. The website shows them in the same order.
- **"Coming soon" style:** add `comingSoon: true,` to a collection. The card
  then says "Peek Preview" with an eye icon. If it has no artworks, its page
  shows the Collector's Circle sign-up instead.
- **Hide a collection without deleting it:** add `hidden: true,`. Remove that
  line, or change it to `false`, to show the collection again.
- **Rename a collection:** change only `name`. Avoid changing `id`. If you do
  change it, you must also rename the photo folder to match.

---

## 10. Change the words on the website

**All text is in `content/site-settings.js`**, except collection names,
descriptions and artwork details, which are in `content/catalogue.js`.

Use **Ctrl + F** (Mac: **Cmd + F**) in your editor to search for the words
you want to change.

| What you see on the website                            | File                 | Section in the file             |
| ------------------------------------------------------ | -------------------- | ------------------------------- |
| WhatsApp number, email, Instagram                      | `site-settings.js`   | `contact:`                      |
| Pre-typed WhatsApp / email messages                    | `site-settings.js`   | `messages:`                     |
| Brand name, footer description, "Atelier & Boutique"   | `site-settings.js`   | `brand:`                        |
| Menu words (Home, Collections, Commissions…)           | `site-settings.js`   | `navigation:`                   |
| "Art that stays with you." + text and buttons below    | `site-settings.js`   | `home:` → `hero:`               |
| The three points under the hero ("Handcrafted in…")    | `site-settings.js`   | `hero:` → `highlights:`         |
| Caption + tag under the hero photo                     | `site-settings.js`   | `hero:` → `imageCaption`, `imageTag` |
| "Atelier Certified / Devoted Craftsmanship" badge      | `site-settings.js`   | `hero:` → `badgeLabel`, `badgeText`  |
| "Explore Our Creations" heading                        | `site-settings.js`   | `home:` → `collections:`        |
| "More than just art." section and quote                | `site-settings.js`   | `home:` → `philosophy:`         |
| Button in that section ("Commission a Piece")          | `site-settings.js`   | `philosophy:` → `buttonLabel`, `buttonLink` |
| "Something beautiful is always in the making."         | `site-settings.js`   | `home:` → `collectorsCircle:`   |
| Text on collection pages (empty-collection message…)   | `site-settings.js`   | `collectionPage:`               |
| Contact page and Commissions text                      | `site-settings.js`   | `contactPage:`                  |
| Footer headings, copyright line                        | `site-settings.js`   | `footer:`                       |
| Collection name, label, description                    | `catalogue.js`       | that collection's block         |
| Artwork name, description, details                     | `catalogue.js`       | that artwork's block            |

### How to edit text safely

Change only the words **inside** the quote marks:

```js
title: "Art that stays with you.",
//      ^^^^^^^^^^^^^^^^^^^^^^^^  change only this part
```

- Keep the `"` at both ends and the `,` at the end of the line.
- To use quote marks **inside** your text, use the curly ones: `“ ”` or `’`.
  A plain `"` inside the text breaks the file.
  ✅ `"We call it “slow art”."`   ❌ `"We call it "slow art"."`
- To add a line break in a long text, you can't press Enter inside the
  quotes. Keep it on one line; the website wraps it automatically.

### Footer links (Privacy Policy, etc.)

Your design shows "Privacy Policy", "Terms of Service" and "Shipping &
Returns" links at the bottom. These pages don't exist yet, so the links are
switched off. When you have those pages, add them in `site-settings.js` →
`footer:` → `bottomLinks:`

```js
bottomLinks: [
  { label: "Privacy Policy", link: "privacy.html" },
],
```

---

## 11. Save your changes to GitHub

Your website files are stored in a GitHub repository:
**https://github.com/Sandhyasalunke/shivelor**

"Saving" has two parts:

1. **Save the file** in your editor (**Ctrl + S**, Mac: **Cmd + S**). This
   updates the file on your computer only.
2. **Commit and push.** This sends a copy of your changes to GitHub. It is
   your backup and history, and it is what you will publish from later.

### Option A: using VS Code buttons (easiest)

1. Click the **Source Control** icon on the left (it looks like a branch with
   three dots), or press **Ctrl + Shift + G**.
2. You will see the files you changed.
3. In the **Message** box at the top, describe your change, for example
   `Add Peacock Mandala to Lippan Art`.
4. Click **Commit**. If VS Code asks "stage all changes?", click **Yes**.
5. Click **Sync Changes** (or **Push**) to send it to GitHub.

### Option B: using the terminal

Open a terminal in the `shivelor` folder and run these three commands:

```bash
git add .
git commit -m "Add Peacock Mandala to Lippan Art"
git push
```

(Change the text in quotes to describe your change.)

> **Photos are included automatically.** Any photo you put inside the
> `images/` folder is sent to GitHub along with your text changes.

---

## 12. Publish the website online

**You have not chosen a hosting platform yet**, so the website isn't online
yet. The code is on GitHub, but GitHub isn't showing it as a website.

What you need to know when you choose:

- Your website is a **static website**: plain files, no database, no build
  step. That is the simplest and cheapest kind to host.
- Any static hosting service can publish it **directly from your GitHub
  repository**. There is **no build command**, and the folder to publish is
  the **main folder** of the repository (the one with `index.html`).
- After it is connected, publishing an update usually means simply pushing
  to GitHub (section 11). The live site updates by itself a minute or two
  later.

When you decide on a hosting service and a domain name (for example
`shivelor.com`), add the exact publishing steps to this section so you have
them in one place.

### Before you publish for the first time

Click the **Setup checklist** box in the corner of your local preview and
make sure it is green:

- ✅ WhatsApp number added
- ✅ Email added
- ✅ Example artworks replaced
- ✅ All photos found

---

## 13. If something goes wrong

### The page is blank, or says "The website content could not load"

There is a small typo in `content/site-settings.js` or `content/catalogue.js`.
It is almost always one of these:

| Problem                                   | Example of the mistake                          |
| ----------------------------------------- | ----------------------------------------------- |
| Missing comma at the end of a line        | `title: "Peacock Mandala"` ← no comma           |
| Missing comma after an artwork block      | `}` instead of `},`                             |
| A plain `"` inside your text              | `description: "Our "best" piece",`              |
| Missing quote mark                        | `title: "Peacock Mandala,`                      |
| A deleted `{`, `}`, `[` or `]`            | half of an artwork block was deleted            |

**How to fix it:**

1. In your editor, press **Ctrl + Z** to undo your last change, save, and
   refresh. If the site works again, re-do the change more carefully.
2. To find the exact line: in the browser press **F12**, click the
   **Console** tab, and read the red message. It names the file and line
   number.

> **Tip:** VS Code helps you here. A typo is underlined with a red squiggle.

### A photo isn't showing (you see "ADD PHOTO" instead)

1. Open the **Setup checklist** box. It lists the exact path the website
   expected.
2. Compare it with the real file, letter by letter:
   - Is the photo in the **right folder**?
   - Does the name match **exactly**, including capital letters?
     (`Rose.jpg` ≠ `rose.jpg`)
   - Is the ending the same? (`.jpg` ≠ `.jpeg` ≠ `.JPG`)
   - Are there hidden spaces in the file name?
3. Rename the file (or fix the name in `catalogue.js`), save, and refresh.

### A change doesn't show in the browser

Do a hard refresh: **Ctrl + Shift + R** (Mac: **Cmd + Shift + R**).

### The WhatsApp button opens the Contact page instead of WhatsApp

Your WhatsApp number is still empty in `content/site-settings.js`. See
section 3.

### Still stuck?

Undo your changes back to the last working version. In VS Code: Source
Control → right-click the file → **Discard Changes**. This returns the file to
how it was at your last commit.

---

### Quick reference card

| Task                         | What to do                                                                        |
| ---------------------------- | --------------------------------------------------------------------------------- |
| Add an artwork               | Photo → `images/collections/<id>/` · add a `{ title, image… },` block in `catalogue.js` |
| Replace a photo              | Copy the new photo over the old one with the **same name**                        |
| Remove an artwork            | Delete its `{ … },` block in `catalogue.js`                                       |
| Add a collection             | New folder in `images/collections/` · copy a collection block in `catalogue.js`   |
| Change WhatsApp / email      | `site-settings.js` → `contact:`                                                   |
| Change any text              | `site-settings.js` (search with Ctrl + F)                                         |
| Preview                      | Double-click `index.html`, refresh with F5                                        |
| Save to GitHub               | VS Code Source Control → message → Commit → Sync                                  |
