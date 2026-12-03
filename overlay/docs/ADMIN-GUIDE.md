# Admin guide – MD College admission portal

For the college staff who update the home page. No technical knowledge needed.

- Test site: https://mdproject.aadritifk.co.in
- Admin login: https://mdproject.aadritifk.co.in/login

The same guide is inside the admin area under **How it works**.

---

## 1. Roles: who can do what

| Role | Can change | Can add users |
|---|---|---|
| **Super Admin – Owner** (Raj, Saturninfo) | Everything | Yes – Super Admins, Admins and Users. Nobody can edit, downgrade or disable the owner. |
| **Super Admin** (developers working under the owner) | Everything | Yes – Super Admins, Admins and Users. Can edit other Super Admins, but never the owner. |
| **Admin** (college staff in charge) | Every section | Yes – Users only. Chooses which sections each User may change. Never sees the Super Admin or Admin option. |
| **User** | Only the sections ticked for them | No |

Examples:
- A clerk who only enters exam-form and scholarship dates gets **Important Dates** only.
- The admission in-charge gets **Online Admission** + **Notice Board**.
- The accounts clerk gets **Fee Structure** only.

A User sees only their own screens in the menu. Opening any other screen shows "You do not have permission".

---

## 2. Adding a user (Admin / Super Admin)

1. Menu → **Users**.
2. Fill in name, e-mail (this is their login), optionally a 10-digit mobile number (they can then log in with the mobile number too; anyone can also set their own number under **My account**) and a password (at least 8 characters), and type the password again.
3. Role:
   - **User** – then tick what they may change.
   - **Admin** – Super Admin only; no ticks are needed because an Admin has everything.
   - **Super Admin** – Super Admin only. For developers you trust: full control, including adding more Super Admins. They cannot touch the owner account.
4. Click **Create user**, then give the person their e-mail and the password. This password is **temporary**.
5. **First login:** the new user must set their own password before they can open anything. Only "Set your own password" is shown until they do. After that, they can change it any time under **My account**.

When you type a password on the Users screen, use **Show** to see it, or **Suggest a strong password** to fill in one that meets the rule.

If you set a new password for an existing user (Edit → New password), it's also temporary. They must choose their own at the next login.

To change rights later, click **Edit** next to the user. To stop someone, click **Disable**. They can no longer log in, and nothing they added is lost. **Enable** reverses it.

---

## 3. Where each entry appears on the website

| Menu screen | What you add | Where it appears |
|---|---|---|
| **Online Admission** | Admission announcement, e.g. "Admission for 12th started" | **Only where you tick**, in any combination (see the next table) |
| **Important Dates** | Other event: scholarship, scrutiny, exam form … | Important Dates table only. Status (Upcoming / Ongoing / Completed) comes from the dates. |
| **Notice Board** | General notice, optional PDF | Notice Board + the Latest ticker (the 6 newest). NEW badge for recent ones; Pin keeps one at the top. |
| **Help Desk** | Course / service + contact person; office timing | Help Desk box: the visitor picks Aided / Unaided / Other, then a course, and sees the contact. |
| **Admission Process** | Steps of the 4 guides (11th, First Year, PG, Existing students) | The list that opens when a visitor clicks a card in Admission Process |
| **Fee Structure** | Tab → Course group → Class with Open / Reserved / Freeship amounts | Fee Structure table (current academic year only) |
| **Important Instructions** | One instruction per entry | Numbered list |
| **Documents Required** | One document per entry | List |
| **FAQ** | Question + answer | FAQ section (click a question to see the answer) |

### Online Admission: the tick boxes

One admission announcement can appear in up to three places. You decide with the ticks:

| Ticked | Online Admission box | Notice Board | Important Dates |
|---|---|---|---|
| Online Admission box only | ✔ (between the From and To dates) | – | – |
| Notice Board only | – | ✔ (from the Notice date, or the From date) | – |
| Important Dates only | – | – | ✔ |
| Online Admission + Notice Board | ✔ | ✔ | – |
| Online Admission + Important Dates | ✔ | – | ✔ |
| Notice Board + Important Dates | – | ✔ | ✔ |
| All three | ✔ | ✔ | ✔ |

Also:
- **Online Admission box ticked:** while today is between From and To, the menu shows **OPEN** and visitors get the "Admissions open" popup once per visit. After the To date it disappears from the box by itself.
- **Notice Board ticked:** it also joins the Latest ticker. "— till <To date>" is added to the text automatically.
- **Process-guide Apply button:** if you choose one (for example "New 11th (FYJC)"), the Apply button in that Admission Process guide links to this announcement while it's open.
- **Where to edit:** these announcements are always edited under **Online Admission**, even though they also show on the Notice Board or in Important Dates. The Notice Board and Important Dates screens list only their own entries.

---

## 4. Everyday rules

- **3 languages.** Write English first. Marathi and Hindi are optional: if left empty, the website shows the English text.
- **Hide vs Delete.** Hide takes an entry off the website but keeps it, and Show brings it back. Delete removes it for good.
- **Order.** On Help Desk, Process, Instructions, Documents, FAQ and Fees, a smaller Order number appears first. Leave gaps (10, 20, 30 …) so you can insert something in between later.
- **Changes are immediate.** If the website still shows the old text, press **Ctrl+F5**.
- **PDFs.** On Online Admission, Important Dates and Notice Board you can upload a PDF (up to 10 MB) instead of typing a link.
- **Passwords.** Change your own under **My account**. If you forget it, ask your Admin to set a new one (Edit → New password).

---

## 5. Security rules (for everyone who logs in)

- **Logging out:** you're logged out automatically after **30 minutes without activity** and when you close the browser. On a shared PC, still click **Log out** when you finish.
- **Wrong passwords:** after **5 wrong passwords** for the same e-mail, login is locked for **15 minutes**. Wait, or ask your Admin to set a new password.
- **Passwords:** **8 to 20 characters**, with at least one **capital letter**, one **small letter**, one **number** and one **special character** (for example @ # $ % & * ! ?). **No spaces.** A checklist under the password box turns green as each rule is met.
- **First login:** a password given by an Admin is temporary. The user must set their own password at their first login.
- **Activity log:** Admins and the Super Admin can see every add, change and delete, plus every login and failed login, under **Activity log**. Entries can't be edited or removed.
- **Cookie notice:** visitors see a notice that the site uses only essential cookies (login and language). There are no tracking or advertising cookies.
