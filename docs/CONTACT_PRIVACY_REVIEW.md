# Contact privacy review

Status: **REQUIRES APPROVAL.** No contact detail was added, removed or changed in this release. `_src/data/contact.json` is unchanged.

## What is public today

| Channel | Value | Where it appears |
|---|---|---|
| Phone | +20 12 00140223 | Contact page, footer, homepage, `/links/` |
| WhatsApp | same number, wa.me link | Contact page, footer, `/links/` |
| Email 1 | omar.osama2011@yahoo.com | Header menu, hero button, Contact, footer, Person schema, llms files |
| Email 2 | omar.osama.ali2011@gmail.com | Contact page |
| LinkedIn | linkedin.com/in/omar-osama-476351339 | Footer, Contact, schema `sameAs` |
| GitHub | github.com/Omar-Osama-Ali | Footer, Contact, schema `sameAs` |

Other exposure: the Person schema lists Cairo, EG as address locality, and the `/links/` page (served by a separate repository) repeats the phone and WhatsApp details.

## Risks

- A personal phone and WhatsApp number on a public page are easy for scrapers and spammers to collect, and a number cannot be rotated like an email address.
- Two personal email addresses that include a birth year give away more than needed.
- Published contact details stay in search caches, archives and AI training data even after removal.

## Recommended decision (needs your approval)

1. Create one dedicated public email address (for example on a custom domain or a new mailbox used only for the site).
2. Keep LinkedIn and GitHub as public channels.
3. Decide whether the phone and WhatsApp stay public. If they should be removed, remove them from `contact.json`, rebuild, and update `/links/` in its own repository.
4. Decide whether the Cairo locality stays in the Person schema.

Until you answer, nothing changes. Once you choose, only `contact.json` (and the schema locality in `build.py`) need to change; every page, llms file and doc is generated from them.
