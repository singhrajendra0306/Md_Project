# MD College – Online Admission Portal (HTML design version)

This folder holds the **HTML version** of the admission portal's first page.
We design and test changes here first. When a change is approved, we copy it
into the Laravel project and upload it to the test site
(https://mdproject.aadritifk.co.in), and later to the live site.

> Read this file fully before your first change. It takes about 10 minutes.

---

## 1. How to open and test

1. Double-click `index.html`. It opens in your browser.
2. After every change, save the file and press **Ctrl+F5** in the browser. This reloads without the old cached copy.
3. Check all three languages with the buttons at the top right: **English / मराठी / हिंदी**.
4. Check on a phone size: in Chrome, press **F12**, then **Ctrl+Shift+M**, then pick a phone.
5. If the page goes blank or a box stays empty, press **F12** and open the **Console** tab.
   The red message there names the file and line that has the mistake.
   It's almost always a missing comma or quote in `settings.js` or `texts.js`.

An internet connection is needed for the logo, the fonts and the help-desk chart.
These load from mdcollegeonline.in and Google Fonts.

---

## 2. What is in this folder

| File | What it contains | Who edits it |
|---|---|---|
| `index.html` | The page layout: which box goes where. Most boxes are empty; the scripts fill them. | Developer, only for layout changes |
| `css/portal.css` | All design: colours, fonts, spacing, mobile layout | Developer / designer |
| `js/settings.js` | **Day-to-day content:** year, links, admission announcements, notices, important dates, help desk, contacts, fees, footer | **Anyone in the team** |
| `js/texts.js` | Every label in **English, Marathi and Hindi**, the FAQ, and the step-by-step admission guides (`PROC`) | Anyone, carefully, in all 3 languages |
| `js/cookie-notice.js` | Cookie notice at the bottom; its text (3 languages) is in `index.html` on the `cookieNotice` box | Developer |
| `js/portal.js` | Page logic: language switch, menu, ticker, notice board, dates table, fee search, popups, login form | Developer only |
| `original/Index.html` | The original single-file version, kept untouched as a backup | Nobody. Do not edit. |
| `README.md` | This guide | Update it when you add something new |
| `CHANGELOG.md` | Short record of every change | **Add a line after every change** |

Scripts load in this order, and the order matters: `settings.js`, then `texts.js`, then `portal.js`.

---

## 3. Golden rules

1. **Make a copy first.** Before editing, copy the file you'll change. For example, copy `settings.js` to `settings - backup 2026-12-01.js`. Delete the copy once the change is checked.
2. **Change text only between quotes.** In `text:"Hello"`, change only `Hello`. Keep the `"`, the `:` and the `,` exactly as they are.
3. **Quotes inside text:** don't type a plain `"` inside a text. Use `'` or `“ ”` instead.
4. **Dates are always `YYYY-MM-DD`**, for example `2026-12-15`.
5. **Every item has 3 languages:** `en`, `mr`, `hi`. Never leave one out. If you don't have the translation yet, copy the English text into it for now.
6. **Never rename a key.** A key is the name before the colon, such as `navFees:` or `phones:`. The page finds text by that name.
7. **Test before you upload:** all 3 languages, desktop and phone, and the Console (F12) with no red errors.
8. **Write one line in `CHANGELOG.md`** saying what you changed, when, and who you are.

---

## 4. Common changes (step by step)

### 4.1 Change the academic year
`js/settings.js` → `year: "2026-27"` → change it to the new year.
Also update `footerRight` and the fee note text (`feeNote`) if they mention the year.

### 4.2 Add a notice to the Notice Board
`js/settings.js` → the `notices: [` list. Add a new line **at the top** (newest first):

```js
{ date:"2026-12-05", link:"", text:{en:"English text", mr:"मराठी मजकूर", hi:"हिंदी पाठ"} },
```

- `link`: leave it `""`, or put a PDF or page address in it.
- Notices up to `newDays` old (3 by default) get a **NEW** badge automatically.
- Remove the sample notices (they start with `[Sample]`) before going live.

### 4.3 Open or close an admission (Online Admission box and popup)
`js/settings.js` → `events: { items: [` … Each item looks like this:

```js
{ category:"admission", level:"jr", group:"existing",
  show:{ online:true, notice:true, dates:true },
  from:"2026-11-25", to:"2026-12-15", link:"#login",
  text:{en:"...", mr:"...", hi:"..."} },
```

| Field | Meaning |
|---|---|
| `category` | `"admission"` shows in the places ticked in `show`. `"event"` (scholarship, exam form …) shows in Important Dates only. |
| `level` | `"all"`, `"jr"` (Junior College), `"sr"` (Senior College) or `"pg"` (PG / Ph.D.) |
| `group` | Optional. Links the item's Apply button to a process guide: `"fyjc"`, `"fy"`, `"pg"` or `"existing"` |
| `show.online` | Shows in the **Online Admission** box, only between `from` and `to` |
| `show.notice` | Also posts it on the **Notice Board** |
| `show.dates` | Also lists it in **Important Dates**, with the status Upcoming, Ongoing or Completed worked out from the dates |
| `from` / `to` | Start and end date. Outside these dates it closes by itself. |
| `link` | Where the Apply button goes |

To close an admission early, set `to` to yesterday's date, or set `show.online` to `false`.

### 4.4 Change a fee
`js/settings.js` → `fees:` → find the tab (for example `"Senior College (Aided)"`) and the row:

```js
["F.Y.B.Com.", 12345, 12345, 0],
```

The order is: **class name, Open fee, Reserved fee, Freeship fee** (the three fee columns of the table).
Write numbers without commas or ₹, because the page formats them (for example 12345 shows as 12,345).

A plain text line that starts with `#`, such as `"#M.Sc. – Unaided",`, is a **group heading**.
Visitors click a heading to open or close its rows.
**Every fee row must be below a heading.** A row placed before the first heading of its tab is not shown.

### 4.5 Help desk: names, phones, emails
`js/settings.js` → `helpdesk:` → `contacts:` → fill `name`, `phone`, `email` for each desk.
The comment at the end of each line says which courses that desk handles.

### 4.6 College phone numbers, address, WhatsApp
`js/settings.js` → `contact:`.
For `whatsapp`, use the country code with no `+`, for example `"919812345678"`. If it's empty, the page shows a Call button instead.

### 4.7 Change a word or label on the page
1. Find the label on the page, for example "Fee Structure".
2. Search for it in `js/texts.js` with **Ctrl+F** to find its key, for example `feesTitle:"Fee Structure"`.
3. Change it under `en`, then change **the same key** under `mr` and `hi`.

### 4.8 Change the admission process steps
`js/texts.js` → `const PROC = {` … Each guide (FYJC, FY, PG, existing students) has its steps in all 3 languages.

### 4.9 Links that still need the real address
In `js/settings.js`, search for **`CHECK`**. Every line marked `// <-- CHECK` still points to a temporary address. These include the registration links, the staff login, the forgot-password page and the menu links. Fill them in before going live.

### 4.10 Colours and fonts
`css/portal.css` → the `:root{ … }` block at the very top.
For example, `--navy:#0b2e59` is the main blue and `--red:#b8122b` is the red. Change a colour **only here** and it updates everywhere.

---

## 5. Page map: box → files → Laravel file

| Box on the page | Content comes from | Laravel file it becomes |
|---|---|---|
| Top bar (phone, Student Login, languages) | `settings.js` → `contact` | `resources/views/portal/partials/top-bar.blade.php` |
| Masthead (logo, name, NAAC) | `settings.js` → `images`, `texts.js` | `partials/masthead.blade.php` |
| Main menu + Faculty dropdown + Staff Login | `texts.js`, `settings.js` → `menuLinks`, `links.staffLogin` | `partials/navigation.blade.php` |
| Latest ticker | `notices` + admission items | `partials/ticker.blade.php` |
| Online Admission box | `events.items` (`show.online`) | `partials/admission-box.blade.php` + admin panel **/admin/events** |
| Help Desk | `helpdesk` | `partials/help-desk.blade.php` + `config/portal.php` |
| Notice Board + archive | `notices` | `partials/notice-board.blade.php` + admin panel **/admin/notices** |
| Important Dates | `events.items` (`show.dates`) | `partials/important-dates.blade.php` |
| Student Login | `loginForm` | `partials/student-login.blade.php` |
| Admission Process cards | `texts.js` → `PROC` | `partials/admission-process.blade.php` |
| Fee Structure | `fees`, `feeNote` | `partials/fee-structure.blade.php` + database table `fee_structures` |
| Instructions + Documents | `texts.js` | `partials/instructions.blade.php` |
| FAQ | `texts.js` | `partials/faq.blade.php` |
| Footer | `contact`, `footerLeft/Right` | `partials/footer.blade.php` |
| Popups | built by `portal.js` | `partials/dialogs.blade.php` |

The same names appear as comments inside `index.html` above each box, for example
`<!-- ===== NOTICE BOARD … Laravel: …/notice-board.blade.php ===== -->`.

**What changes in Laravel:** notices, admission announcements, important dates and fees
move from `settings.js` to the **database**. Staff then manage them from the admin panel instead of editing a file.
Design (`portal.css`), texts (`texts.js` → `portal-lang.js`) and logic (`portal.js`) are carried over as files.

---

## 6. From HTML to the test site: workflow

1. Change and test here, in this folder (section 1).
2. Add a line to `CHANGELOG.md`.
3. Ask for the change to be converted into the Laravel files. Section 5 shows which file each part goes to.
4. Upload the changed Laravel files to `public_html/mdproject/` on the test server, then clear Laravel's cache.
5. Check https://mdproject.aadritifk.co.in.
6. Only after approval on the test site does it go to the live mdcollegeonline.in server.

---

## 7. Notes for developers

- `index.html` contains no hard-coded text, except the college name in the masthead. Labels come from `data-t="key"`, which `portal.js` looks up in `T`/`T2`/`T3`/`T4`/`T5` (in `texts.js`) for the selected language.
- The chosen language is remembered in the browser. The admissions popup shows once per browser session.
- `events.apiUrl` and `noticeBoard.noticesApi`: when these are set (for example `/api/academic-events`), the page loads live data from Laravel. If the API is unreachable, it falls back to the lists in `settings.js`.
- `loginForm.csrfField` must be `"_token"` once the page is served by Laravel.
- Keep `portal.js` free of college-specific text. Put text in `texts.js` and data in `settings.js`.
