# Shivelor Website — Update Guide

This guide shows you how to update your Shivelor website yourself:
add artwork, change photos, choose your Trending Bouquets, edit text and
publish.

You do **not** need to be a developer. For everyday updates you only edit
**two files** and add photos to **folders**.

> The website is built with **React** (using **Next.js**). You don't need to
> know either. Everything you change is in plain lists of text, explained
> below.

---

## Contents

1. [What is inside your website folder](#1-what-is-inside-your-website-folder)
2. [See the website on your computer](#2-see-the-website-on-your-computer)
3. [Add your WhatsApp number and email (do this first)](#3-add-your-whatsapp-number-and-email-do-this-first)
4. [Photos: format, size and file names](#4-photos-format-size-and-file-names)
5. [Add the homepage photos and collection covers](#5-add-the-homepage-photos-and-collection-covers)
6. [Add a new artwork to a collection](#6-add-a-new-artwork-to-a-collection)
7. [Choose your Trending Bouquets](#7-choose-your-trending-bouquets)
8. [Replace a photo](#8-replace-a-photo)
9. [Remove an artwork](#9-remove-an-artwork)
10. [Add a new collection](#10-add-a-new-collection)
11. [Change the words on the website](#11-change-the-words-on-the-website)
12. [Check everything before publishing](#12-check-everything-before-publishing)
13. [Save your changes to GitHub](#13-save-your-changes-to-github)
14. [Publish the website online](#14-publish-the-website-online)
15. [If something goes wrong](#15-if-something-goes-wrong)

---

## 1. What is inside your website folder

```
shivelor/
│
├── content/                      ← ★ THE TWO FILES YOU EDIT ★
│   ├── site-settings.ts          ← WhatsApp, email, and all the website text
│   └── catalogue.ts              ← Your collections and artworks
│
├── public/
│   └── images/                   ← ★ WHERE YOUR PHOTOS GO ★
│       ├── site/                 ← Homepage photos (philosophy.jpg, logo)
│       └── collections/
│           ├── lippan-art/       ← Lippan Art photos
│           ├── blooming-bouquets/
│           ├── little-keepsakes/
│           ├── wearables/        ← Wearables (hair accessories) photos
│           ├── gifts-for-him/
│           ├── gifts-for-her/
│           ├── art-and-paintings/
│           ├── creative-projects/
│           └── coming-soon/
│
├── src/                          ← The website's design and code (don't edit)
│   ├── app/                      ← The pages (homepage, collections, contact)
│   ├── components/               ← Building blocks (header, cards, gallery…)
│   └── lib/                      ← Helpers (WhatsApp links, photo checks…)
│
├── WEBSITE_UPDATE_GUIDE.md       ← This guide
├── package.json                  ← List of tools the website uses (don't edit)
│
├── node_modules/                 ← Installed tools (created by "npm install")
└── out/                          ← The finished website (created by "npm run build")
```

**The simple rule:**

| You want to change…                         | Open this                     |
| ------------------------------------------- | ----------------------------- |
| WhatsApp number, email, Instagram           | `content/site-settings.ts`    |
| Any text on the homepage or other pages     | `content/site-settings.ts`    |
| Collections, artworks, trending bouquets    | `content/catalogue.ts`        |
| Photos                                      | the folders in `public/images/` |

Every page is built automatically from these two files. When you add a
collection in `catalogue.ts`, it appears on the homepage, in the menu and in
the footer, and gets its own page. You don't touch anything else.

Each photo folder has a small note called `_PUT-PHOTOS-HERE.txt` explaining
what goes inside. You can leave it there; it is harmless.

> **VS Code helps you.** The two content files are "typed": if you misspell a
> field name or forget a quote mark, VS Code underlines it in **red**. Hover
> over the red line to read what is wrong.

---

## 2. See the website on your computer

### First time only: install the tools

1. Open the `shivelor` folder in **VS Code**.
2. Open a terminal: menu **Terminal → New Terminal**.
3. Type this and press **Enter**:

   ```bash
   npm install
   ```

   It takes about a minute. It creates the `node_modules` folder. You only
   need to do this once, or again if you download the project onto a new
   computer.

### Every time: start the preview

1. In the VS Code terminal, type:

   ```bash
   npm run dev
   ```

2. Wait until you see `✓ Ready`. Then open this address in your browser:

   **http://localhost:3000**

3. Leave the terminal running while you work. **Every time you save a
   file, the browser updates by itself** within a second or two. No refresh
   needed.

4. When you are done, click in the terminal and press **Ctrl + C** to stop
   the preview.

> `localhost:3000` only works **on your computer**, while `npm run dev` is
> running. Your public website is **https://shivelor.vercel.app** (section 14).

### The "Setup checklist" box (only you can see it)

While previewing, a small box appears in the **bottom-left corner**:

> ⚙ Setup checklist · 4 to do

Click it to see what is still missing:

- your WhatsApp number or email,
- the example artworks that still need replacing,
- **every photo the website is looking for but cannot find**, with the exact
  folder and file name it expects,
- photos that are too large and will load slowly on phones.

When everything is in place it turns green:
**✓ All photos found & contact details set**.

This box only appears with `npm run dev`. **It is never part of the published
website.**

Empty photo spaces show a soft placeholder with **"ADD PHOTO"** and the exact
path, for example `public/images/collections/lippan-art/cover.jpg`. On the
published website, visitors see "Photograph coming soon" instead.

---

## 3. Add your WhatsApp number and email (do this first)

1. Open **`content/site-settings.ts`**.
2. Near the top, find this part:

   ```ts
   contact: {
     whatsapp: "",
     email: "",
     instagram: "",
   },
   ```

3. Type your details **between the quote marks**:

   ```ts
   contact: {
     whatsapp: "+91 98765 43210",
     email: "hello@yourdomain.com",
     instagram: "yourinstagramname",
   },
   ```

   *(These are made-up examples. Use your real details.)*

   - **WhatsApp:** your number with the country code (+91 for India). Spaces
     and the + sign are fine. If you type only a 10-digit mobile number, the
     website adds +91 automatically.
     **Or paste your WhatsApp link** instead, any of these work:
     `"https://wa.me/919876543210"`, or a WhatsApp Business link such as
     `"https://wa.me/message/ABC123"` (WhatsApp Business app → Settings →
     Business tools → Short link).
     Either way, **every WhatsApp button on the website opens a chat with
     you**: on a phone it opens the WhatsApp app; on a computer it opens
     WhatsApp Web.
   - **Email:** your full email address.
   - **Instagram:** optional. Write your username **without** the @. Leave it
     as `""` to hide Instagram from the website.

4. Save the file (**Ctrl + S**). The preview updates by itself.

**What this changes automatically:**

- the WhatsApp and Email buttons in the phone menu,
- the **Enquire** button on every artwork and every Trending Bouquet,
- the "Ask on WhatsApp" and "Email Us" buttons on collection pages,
- the Contact page and the Commissions section,
- the "Contact Us" column in the footer,
- the "Notify Me" button in the Collector's Circle.

### The message visitors send you

When a visitor taps a WhatsApp or email button, a message is already typed for
them. You can change the wording in the same file, in the `messages:` section:

```ts
messages: {
  general:    "Hello Shivelor! I’d love to know more about your handmade creations.",
  collection: "Hello Shivelor! I’d love to know more about your {collection} collection.",
  artwork:    "Hello Shivelor! I’m interested in “{artwork}” from your {collection} collection. Could you share more details?",
  commission: "Hello Shivelor! I’d like to discuss a custom commission.",
  emailSubject: "Enquiry from the Shivelor website",
},
```

`{artwork}` and `{collection}` are replaced automatically with the real names,
so you always know which piece the customer means. Keep those words in curly
brackets exactly as they are.

---

## 4. Photos: format, size and file names

### Format

| Use             | When                                                 |
| --------------- | ---------------------------------------------------- |
| **.jpg** ✅     | Best for photos of artwork. Use this almost always.  |
| .webp           | Also fine. Smaller files, same quality.              |
| .png            | Only for logos or graphics with transparent parts.   |

iPhone `.heic` photos do **not** work on websites. Change your iPhone camera
to "Most Compatible" (Settings → Camera → Formats), or convert the photos to
JPG first.

### Size

Phone photos are often 3–8 MB each, which makes a website slow on mobile data.
Before adding a photo, make it smaller:

- **Longest side:** about **1600–2000 pixels**
- **File size:** ideally **under 500 KB**

A free, simple tool is **https://squoosh.app**. Drop the photo in, choose
"MozJPEG", set the width to about 1600, then download. The Setup checklist
warns you about any photo over 1.5 MB.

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

The website checks names **exactly** (capital letters too), even on Windows
and Mac. If a photo shows on your computer, it will also work once published.

### Will my artwork be cropped?

- **Artwork photos are never cropped.** On collection pages, in the Trending
  Bouquets section and in the large viewer, each photo is shown **whole**, on
  a soft lavender "mount" like a framed print. Tall, wide and square photos
  all fit.
- **The homepage photos and collection *cover* photos** fill fixed-shape frames
  so the design stays neat. Choose a photo with the important part near the
  middle, or set a "focus" (see section 5).

---

## 5. Add the homepage photos and collection covers

### Homepage photos

**The big framed photo at the top of the homepage shows your bouquets.**
It uses the Blooming Bouquets cover photo:

```
public/images/collections/blooming-bouquets/cover.jpg
```

So one photo does two jobs: the top of the homepage *and* the Blooming
Bouquets card. Until that photo is added, the frame shows your **first
Trending bouquet** (section 7). Clicking the frame opens the Blooming
Bouquets collection.

Best shape: landscape (about 5 : 4).

> To use a different photo there, save it in `public/images/site/` (for example
> `hero.jpg`) and in `content/site-settings.ts` → `hero:` change
> `image: "images/collections/blooming-bouquets/cover.jpg",` to
> `image: "images/site/hero.jpg",`

The other homepage photo goes in **`public/images/site/`**:

| File name           | Where it appears                                     | Best shape               |
| ------------------- | ---------------------------------------------------- | ------------------------ |
| `philosophy.jpg`    | Tall photo in the "More than just art" section      | Portrait (about 4 : 5)   |

### Collection cover photos

Each collection's card on the homepage shows a **cover photo**. Save it as
**`cover.jpg`** inside that collection's folder:

```
public/images/collections/lippan-art/cover.jpg
public/images/collections/blooming-bouquets/cover.jpg
… and so on for each collection
```

The card frame is landscape on computers and square on phones, so a photo
with the artwork in the centre works best.

> If a collection has no `cover.jpg`, its card automatically uses the
> **first artwork photo** in that collection.

### Focus: choose which part of a cover photo stays visible

If the top of a cover photo gets cut off, add a "focus" in
`content/catalogue.ts`, under that collection's `cover` line:

```ts
cover: "cover.jpg",
coverFocus: "center top",
```

For the homepage photos, change `imageFocus` in `content/site-settings.ts`.
Allowed values: `"center"`, `"top"`, `"bottom"`, `"left"`, `"right"`, or a
mix such as `"center top"`.

### Your logo (optional)

The logo currently shows the word "Shivelor" in a cream box, as in the design.
To use a logo image instead:

1. Save it as `public/images/site/logo.png`.
2. In `content/site-settings.ts`, under `brand:`, change `logoImage: "",` to
   `logoImage: "images/site/logo.png",`

---

## 6. Add a new artwork to a collection

**Example:** you made a new Lippan art piece called "Peacock Mandala".

### Step 1: Save the photo in the right folder

Rename the photo `peacock-mandala.jpg` and put it in:

```
public/images/collections/lippan-art/
```

### Step 2: Add the artwork to the catalogue

1. Open **`content/catalogue.ts`**.
2. Find the Lippan Art collection. It starts with `id: "lippan-art",`.
3. Find its `artworks: [` line.
4. Add your artwork **inside** the square brackets `[ ]` as a new block:

```ts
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

| Line            | What to write                                                       | Required? |
| --------------- | ------------------------------------------------------------------- | --------- |
| `title`         | The artwork's name                                                  | Yes       |
| `image`         | The photo's file name, **just the name**, not the folder            | Yes       |
| `description`   | One or two sentences about it                                       | Optional  |
| `details`       | Short facts: size, materials, price ("Price on request", "₹4,500"…) | Optional  |
| `trending`      | `1`, `2`, `3`… to show it in the homepage Trending section in that place (see section 7) | Optional  |

Optional lines can be deleted.

> You only write the file name (`peacock-mandala.jpg`). The website knows to
> look in `public/images/collections/lippan-art/` because the artwork is in
> the Lippan Art collection.

### Adding a bouquet: Mini Blooms or Grand Blooms

Blooming Bouquets is split into two smaller collections, each with its own page:

| Collection       | For             | Page                                          |
| ---------------- | --------------- | --------------------------------------------- |
| **Mini Blooms**  | small bouquets  | `/collections/blooming-bouquets/mini-blooms/`  |
| **Grand Blooms** | large bouquets  | `/collections/blooming-bouquets/grand-blooms/` |

The Blooming Bouquets page itself shows one card for each, and visitors pick one.

1. Save the photo in `public/images/collections/blooming-bouquets/`
   (the same folder for both).
2. In `content/catalogue.ts`, find `id: "mini-blooms",` or `id: "grand-blooms",`.
3. Add your bouquet inside **that** collection's `artworks: [ ]`, exactly like
   the example above. Put each bouquet in **one** list only.

**To move a bouquet** from Mini to Grand (or back): cut its whole `{ … },`
block and paste it into the other `artworks: [ ]` list.

**To change a card** (name, small label, description or photo): edit the
`name`, `tag`, `description` and `cover` lines at the top of Mini Blooms or
Grand Blooms.

### Step 3: Check the commas and brackets

Every artwork block starts with `{` and ends with `},` (a closing bracket
**and a comma**), and each line inside ends with a comma. If something is
wrong, VS Code shows a **red underline**.

### Step 4: Save

Save `catalogue.ts`. The preview updates by itself. Open
**Collections → Lippan Art** to see your new artwork with its photo, details
and an **Enquire** button.

**Order:** artworks appear in the same order as in the file, the first one
top-left. To move one, cut its whole `{ … },` block and paste it elsewhere in
the list.

### Replace the examples

The example pieces the website started with ("Example Lippan Piece…" and
"Example Bouquet…") have all been replaced with real artworks. If you copy
one in from an old file, change it into a real piece or delete it
(section 9).

### Sharing one artwork

Every artwork has its own link that opens it straight away, for example:

```
/collections/lippan-art/#peacock-mandala
```

The part after `#` is the title in lowercase, with hyphens. Handy for sending
a customer one particular piece on WhatsApp.

---

## 7. Choose your Trending Bouquets

The homepage has a **Trending Bouquets** section, a sideways-scrolling row
of bouquet cards between "Explore Our Creations" and "More than just art".

- The bouquets come from your **Blooming Bouquets** collection, from both
  Mini Blooms and Grand Blooms.
- Tapping a bouquet opens it, enlarged, on its own page (Mini Blooms or
  Grand Blooms).
- Each card has a WhatsApp **Enquire** button.
- The last card, **"View all bouquets"**, goes to the Blooming Bouquets page.

### Make a bouquet "trending"

In `content/catalogue.ts`, inside Mini Blooms or Grand Blooms, add
`trending: 3,` to the bouquet. The number is its place in the row
(1 = first, 2 = second…):

```ts
          {
            title: "Blush Peony Bouquet",
            image: "blush-peony.jpg",
            description: "Crepe-paper peonies with dried lavender.",
            details: "Hand-tied · 14 inch",
            trending: 3,
          },
```

To take it off the Trending row, delete the `trending: …,` line. The
bouquet stays in its collection.

- Trending bouquets appear in **number order** (1, 2, 3…). Give each one a
  different number. (`trending: true,` also works: those come after the
  numbered ones.)
- If **no** bouquet is marked trending, the section shows the first bouquets
  in the collection instead.
- If the collection has **no** bouquets at all, the section hides itself.

### Section settings

In `content/site-settings.ts` → `home:` → `trending:`

```ts
trending: {
  show: true,                         // false = hide the section
  collectionId: "blooming-bouquets",  // which collection it uses
  maxItems: 8,                        // the most pieces it shows
  eyebrow: "Trending Now",
  title: "Trending Bouquets",
  subtitle: "Everlasting blooms our collectors are loving this season.",
  …
},
```

> To feature a different collection later (for example Little Keepsakes),
> change `collectionId` to that collection's id, and change the title text.

---

## 8. Replace a photo

**Option A: keep the same file name (easiest)**

1. Rename the new photo to exactly the same name as the old one, for example
   `peacock-mandala.jpg`.
2. Copy it into the same folder and choose **Replace**.
3. Refresh the browser. If the old photo still shows, press
   **Ctrl + Shift + R** (Mac: **Cmd + Shift + R**).

You don't need to edit any file.

**Option B: use a new file name**

1. Put the new photo in the folder, for example `peacock-mandala-v2.jpg`.
2. In `content/catalogue.ts`, change that artwork's `image:` line to
   `image: "peacock-mandala-v2.jpg",`
3. Save, then delete the old photo from the folder.

---

## 9. Remove an artwork

1. Open `content/catalogue.ts`.
2. Find the artwork's block, from its `{` down to its `},`.
3. Select the whole block, including the `{` and the `},`, and delete it.
4. Save.
5. *(Optional)* Delete its photo from the folder.

If a collection has **no** artworks, its page shows a friendly message
("New pieces are being photographed") with WhatsApp and email buttons.

---

## 10. Add a new collection

**Example:** a new collection called "Resin Art".

### Step 1: Create the photo folder

Inside `public/images/collections/`, create a folder named **`resin-art`**.

The folder name is the collection's **id**:

- lowercase letters, numbers and hyphens only (no spaces, no `&`),
- different from every other collection.

| Collection name       | id / folder name       |
| --------------------- | ---------------------- |
| Resin Art             | `resin-art`            |
| Wedding Gifts         | `wedding-gifts`        |
| Art & Paintings       | `art-and-paintings`    |

### Step 2: Add photos

- `cover.jpg`, the card photo for the homepage
- one photo per artwork

### Step 3: Add the collection to the catalogue

1. Open `content/catalogue.ts`.
2. Copy an existing collection block, such as "Gifts for Her", from its `{`
   down to its `},`.
3. Paste it where you want the new collection to appear.
4. Change the details:

```ts
  {
    id: "resin-art",
    name: "Resin Art",
    tag: "Handpoured",
    description: "Glossy handpoured resin trays, coasters and keepsakes.",
    cover: "cover.jpg",
    artworks: [
      {
        title: "Ocean Wave Tray",
        image: "ocean-tray.jpg",
        details: "12 × 8 inch",
      },
    ],
  },
```

### Step 4: Save

The new collection appears automatically:

- as a card on the homepage,
- in the **Collections** menu and the phone menu,
- in the footer's "Artisan Collections" list,
- in the collection buttons on every collection page,
- as its own page: `/collections/resin-art/`.

> **Layout tip:** the homepage shows 4 cards per row on computers and 2 on
> phones. If the last row is not full, its cards are placed in the middle,
> so any number of collections looks neat.

### More collection options

- **Reorder collections:** move whole collection blocks up or down.
- **"Coming soon" style:** add `comingSoon: true,`. The card then says
  "Peek Preview", and an empty collection page shows the Collector's Circle
  sign-up.
- **Hide a collection without deleting it:** add `hidden: true,`.
- **Rename a collection:** change only `name`. If you ever change `id`,
  rename the photo folder to match.

---

## 11. Change the words on the website

**All text is in `content/site-settings.ts`**, except collection and artwork
details, which are in `content/catalogue.ts`.

Use **Ctrl + F** (Mac: **Cmd + F**) to search for the words you want to change.

| What you see on the website                            | File                 | Section in the file               |
| ------------------------------------------------------ | -------------------- | --------------------------------- |
| WhatsApp number, email, Instagram                      | `site-settings.ts`   | `contact:`                        |
| Pre-typed WhatsApp / email messages                    | `site-settings.ts`   | `messages:`                       |
| Brand name, footer description, Google description     | `site-settings.ts`   | `brand:`                          |
| Menu words (Home, Collections, Commissions…)           | `site-settings.ts`   | `navigation:`                     |
| "Art that stays with you." and the text below          | `site-settings.ts`   | `home:` → `hero:`                 |
| The three points under the hero                        | `site-settings.ts`   | `hero:` → `highlights:`           |
| "Blooming Bouquets" caption and "Everlasting" label on the top photo | `site-settings.ts` | `hero:` → `imageCaption`, `imageTag` |
| "Explore Our Creations" heading                        | `site-settings.ts`   | `home:` → `collections:`          |
| "Trending Bouquets" section                            | `site-settings.ts`   | `home:` → `trending:`             |
| "More than just art." section, quote, button           | `site-settings.ts`   | `home:` → `philosophy:`           |
| "Something beautiful is always in the making."         | `site-settings.ts`   | `home:` → `collectorsCircle:`     |
| Collection page text (empty-collection message…)       | `site-settings.ts`   | `collectionPage:`                 |
| Contact page and Commissions text                      | `site-settings.ts`   | `contactPage:`                    |
| "Page not found" text                                  | `site-settings.ts`   | `notFound:`                       |
| Footer headings, copyright line                        | `site-settings.ts`   | `footer:`                         |
| Collection name, label, description                    | `catalogue.ts`       | that collection's block           |
| Artwork name, description, details                     | `catalogue.ts`       | that artwork's block              |

### How to edit text safely

Change only the words **inside** the quote marks:

```ts
title: "Art that stays with you.",
//      ^^^^^^^^^^^^^^^^^^^^^^^^  change only this part
```

- Keep the `"` at both ends and the `,` at the end of the line.
- For quote marks **inside** your text, use the curly ones: `“ ”` or `’`.
  ✅ `"We call it “slow art”."`   ❌ `"We call it "slow art"."`
- Keep long text on one line. The website wraps it automatically.

### Footer links (Privacy Policy, etc.)

Your design shows "Privacy Policy", "Terms of Service" and "Shipping &
Returns" links. These pages don't exist yet, so the links are switched off.
When you have the pages, add them in `site-settings.ts` → `footer:` →
`bottomLinks:`

```ts
bottomLinks: [
  { label: "Privacy Policy", link: "/privacy/" },
],
```

---

## 12. Check everything before publishing

Before saving to GitHub or publishing, run this once in the VS Code terminal.
If `npm run dev` is still running, stop it first with **Ctrl + C**:

```bash
npm run build
```

- ✅ If it ends with a list of pages and no red errors, everything is fine.
  The finished website is now in the **`out/`** folder.
- ❌ If it shows an error, read the file name and line number it mentions.
  That's where the typo is (see section 15).

You can look at the finished `out/` website with:

```bash
npm run preview
```

Then open **http://localhost:4000**. Press **Ctrl + C** to stop.

---

## 13. Save your changes to GitHub

Your website files are stored at:
**https://github.com/Sandhyasalunke/shivelor**

### Option A: using VS Code buttons (easiest)

1. Click the **Source Control** icon on the left (a branch with three dots),
   or press **Ctrl + Shift + G**.
2. Type a short message describing your change, for example
   `Add Peacock Mandala to Lippan Art`.
3. Click **Commit**. If VS Code asks "stage all changes?", click **Yes**.
4. Click **Sync Changes** (or **Push**) to send it to GitHub.

### Option B: using the terminal

```bash
git add .
git commit -m "Add Peacock Mandala to Lippan Art"
git push
```

> Photos in `public/images/` are included automatically. The `node_modules`
> and `out` folders are **not** uploaded. They are rebuilt when needed.

---

## 14. Publish the website online

Your website is live on **Vercel** at:

**https://shivelor.vercel.app**

Vercel is connected to your GitHub repository. **To publish an update, just
do step 13** (commit and push to GitHub). Vercel notices the push, builds the
website by itself, and the live site updates a minute or two later. Refresh
the page to see it.

You can watch each update being published in your Vercel dashboard under
**Deployments**. A green "Ready" means it is live.

These are the settings Vercel uses (already set up, shown here for reference):

| Setting              | Value              |
| -------------------- | ------------------ |
| Framework            | Next.js            |
| Build command        | `npm run build`    |
| Output folder        | `out`              |
| Node.js version      | 20 or newer        |

> **Your own domain:** to use an address like `shivelor.com` later, buy the
> domain and add it in Vercel → your project → **Settings → Domains**. Nothing
> in the website files needs to change.

### Before you publish for the first time

Make sure the **Setup checklist** (bottom-left while previewing) is green:

- ✅ WhatsApp number added
- ✅ Email added
- ✅ Example artworks and bouquets replaced
- ✅ All photos found

---

## 15. If something goes wrong

### A red underline in VS Code, or an error in the browser / terminal

There is a small typo in `content/site-settings.ts` or `content/catalogue.ts`.
The error message names the **file and line number**. Usually it is:

| Problem                                   | Example of the mistake                          |
| ----------------------------------------- | ----------------------------------------------- |
| Missing comma at the end of a line        | `title: "Peacock Mandala"` ← no comma           |
| Missing comma after an artwork block      | `}` instead of `},`                             |
| A plain `"` inside your text              | `description: "Our "best" piece",`              |
| Missing quote mark                        | `title: "Peacock Mandala,`                      |
| A misspelled field name                   | `titel: "Peacock Mandala",`                     |
| A deleted `{`, `}`, `[` or `]`            | half of an artwork block was deleted            |

**Fix:** press **Ctrl + Z** to undo your last change and save. Then try again
more carefully. Hover over the red underline to see what VS Code expects.

### A photo isn't showing ("ADD PHOTO" instead)

1. Open the **Setup checklist** box. It lists the exact path the website
   expects.
2. Compare it with the real file, letter by letter:
   - Is the photo in the **right folder** (inside `public/images/…`)?
   - Does the name match **exactly**, including capital letters?
   - Is the ending the same? (`.jpg` ≠ `.jpeg` ≠ `.JPG`)
3. Rename the file (or fix the name in `catalogue.ts`), then refresh.

### "npm: command not found"

Node.js isn't installed on this computer. Download the **LTS** version from
https://nodejs.org, install it, close and reopen VS Code, then run
`npm install` again.

### "Port 3000 is in use"

The preview is already running in another terminal. Use that one, or close it
with **Ctrl + C**. Next.js may also offer another address such as
`http://localhost:3001`. That works too.

### The WhatsApp button opens the Contact page instead of WhatsApp

Your WhatsApp number is still empty in `content/site-settings.ts` (section 3).

### Still stuck?

Undo your changes back to the last working version. In VS Code: Source
Control → right-click the file → **Discard Changes**.

---

### Quick reference card

| Task                         | What to do                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------------ |
| Preview                      | `npm run dev` → open http://localhost:3000                                                 |
| Add an artwork               | Photo → `public/images/collections/<id>/` · add `{ title, image… },` in `catalogue.ts`     |
| Make a bouquet trending      | Add `trending: true,` to it in `catalogue.ts`                                              |
| Replace a photo              | Copy the new photo over the old one with the **same name**                                 |
| Remove an artwork            | Delete its `{ … },` block in `catalogue.ts`                                                |
| Add a collection             | New folder in `public/images/collections/` · copy a collection block in `catalogue.ts`     |
| Change WhatsApp / email      | `site-settings.ts` → `contact:`                                                            |
| Change any text              | `site-settings.ts` (search with Ctrl + F)                                                  |
| Check before publishing      | `npm run build`                                                                            |
| Save to GitHub               | VS Code Source Control → message → Commit → Sync                                           |
