# MD College Admission Portal — mdproject kit

Laravel 11 add-on kit for the MD College Online admission portal.
Test site: https://mdproject.aadritifk.co.in (run here first, before the real hosting).

## What is in here
| Path | What it is |
|---|---|
| `html-design/` | HTML design of the admission portal (finalised here first, then converted to Laravel). `original/Index.html` = the old portal page it was rebuilt from |
| `overlay/` | Files copied on top of a fresh Laravel 11 install (app, routes, views, migrations, seeders, public css/js) |
| `install.sh` | First-time install on the server |
| `update.sh` | Apply a newer kit to an existing install |
| `env.mdproject.example` | Settings template — copy to `env.mdproject` and fill in DB / admin passwords (from cPanel > MySQL Databases) |
| `STEPS - mdproject.aadritifk.co.in.md` | Step-by-step deployment for the test site |
| `ADMIN-GUIDE.md` | For the college admin: using the backend |
| `DEVELOPER-GUIDE.md` | For developers: structure, roles/permissions, how to add a module |

## Important
- `env.mdproject` (real passwords) is **not** in GitHub on purpose — `.gitignore` blocks it. Keep it only on your computer/server.
- Roles: Super Admin (Raj + developers) → Admin (college staff) → Users with per-section rights. Admins/Users never get Super Admin.
