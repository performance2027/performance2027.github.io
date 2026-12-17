# Editing guide for organisers

This guide explains how to change what the Performance 2027 website says. You
only need a web browser and a GitHub account with access to this repository.
You do not need to install anything, run commands or touch any code.

## The one rule

**Only publish facts the organisers have confirmed.** Never copy dates, fees,
names or venues from earlier editions, and never guess. If something is not
confirmed yet, leave it out: the site then shows "Coming soon" or "TBA" for it.

## Where things are

Everything you can edit is in the `src/content` folder.

| What you see on the site                                     | File to edit                           |
| ------------------------------------------------------------ | -------------------------------------- |
| Call for Papers page and its Home card                       | `src/content/pages/call-for-papers.md` |
| Programme page and its Home card                             | `src/content/pages/programme.md`       |
| Organisation page and its Home card                          | `src/content/pages/organisation.md`    |
| Registration page and its Home card                          | `src/content/pages/registration.md`    |
| Venue page and its Home card                                 | `src/content/pages/venue.md`           |
| Contact page                                                 | `src/content/pages/contact.md`         |
| Conference name, series, city, country, year and venue name  | `src/content/settings/event.yaml`      |
| Organisers' contact email on the Contact page                | `src/content/settings/event.yaml`      |
| "About the conference" text and the photo credit on Home     | `src/content/settings/home.yaml`       |
| Updates on Home (one file per update)                        | `src/content/updates/`                 |
| Past editions on Home, Contact and the footer (one per year) | `src/content/past-editions/`           |
| Organising committee on the Organisation page (one per role) | `src/content/committee/`               |

Anything not in this table, such as the page layout, the photo itself or the
"Important dates" box, needs a developer. Ask the site owner.

## How the files look

### Page files (`src/content/pages/`)

Each page file has a short header between two `---` lines, then the page text.

```markdown
---
title: Programme
lead: The Performance 2027 conference programme will be published here.
status: pending
summary: The conference programme will be published here.
order: 2
notice: The programme has not been published yet. Please check back on this page.
---

The page text goes here, below the second `---` line.

- A list item
- Another list item
```

- `title`: the page heading and its name in the menu.
- `lead`: the sentence under the heading.
- `status`: see [Coming soon, TBA and status](#coming-soon-tba-and-status).
- `summary`: the short line on the page's card on Home.
- `order`: the position in the menu (1 comes first).
- `notice`: optional. A highlighted sentence near the top of the page. Delete
  the line when it no longer applies.
- `showOnHome`: optional. Write `showOnHome: false` to leave the page off the
  Home cards (Contact uses this).

The text below the header is written in Markdown: a blank line starts a new
paragraph, `- ` starts a list item, `**bold**` makes text bold and
`[link text](https://example.org)` makes a link. GitHub's editor has a
**Preview** tab that shows how the text will look.

### Settings files (`src/content/settings/`)

These are simple `name: value` lists. Keep the name, the colon and the space,
and change only the value. Lines starting with `#` are notes for editors and
never appear on the site.

```yaml
series:
seriesName:
city: Madrid
country: Spain
year: 2027
venue:
contactEmail: performance2027conf@gmail.com
```

`city:` or `venue:` with nothing after it means that value is not confirmed,
so the site shows "TBA" for it. `series` (the small label above the title on
Home) and `seriesName` (used in the footer, the Contact page and the page
description) name the organising body. Leave them empty while it is not
confirmed: the site then leaves those parts out, with no "TBA". `contactEmail` is the address shown on the Contact page. The site
protects it from spam bots automatically, so write it plainly; leave it empty
to show no address. In `home.yaml`, each "About" paragraph is a line starting with
`- ` under `about:`, indented by two spaces.

### Updates (`src/content/updates/`)

One file per update. The header holds the date, written as year-month-day; the
text goes below the second `---` line.

```markdown
---
date: 2027-01-15
---

The call for papers is now open.
```

Leave `date:` empty if the date is not known yet: the site then shows "TBA".
Updates without a date are listed first, then the newest date first. Keep each
update to one short sentence or two.

### Past editions (`src/content/past-editions/`)

One file per year, named after the year, for example `2026.yaml`:

```yaml
year: 2026
city: Ghent
url: https://performance2026.github.io/
note: joint with ACM SIGMETRICS
```

`note` is optional; delete the line if there is none. The newest year is shown
first.

### Organising committee (`src/content/committee/`)

One file per role, for example `tpc-chairs.yaml`:

```yaml
role: TPC Chairs
order: 2
members:
  - name: Weina Wang
    affiliations:
      - Carnegie Mellon University, USA
  - name: Andrea Marin
    affiliations:
      - University of Venice, Italy
```

- `role`: the heading shown on the Organisation page.
- `order`: the position of the role on the page (1 comes first).
- `members`: one entry per person, in the order they should appear. Each
  person starts with `- name:` and has at least one affiliation, each on its
  own line starting with `- `, indented by four more spaces. Give each
  affiliation as "Institution, Country", for example
  `IMDEA Networks, Spain`, and write the United States as `USA`.

The site shows each person as "Name (Affiliation)" and separates several
affiliations with semicolons, for example "Vincenzo Mancuso (IMDEA Networks,
Spain; University of Palermo, Italy)". To add, remove or correct a person, edit only their
entry; nothing else needs to change. To add a role, copy an existing file,
give it a new name and change its contents. The committee is only shown while
the Organisation page is not `pending`.

## Coming soon, TBA and status

- **Coming soon** marks a whole section that is not ready. A page with
  `status: pending` shows only its notice and a "Coming soon" badge, and its
  Home card shows "Coming soon". **Any text you write below the header of a
  pending page is not published**, so you can prepare a draft there safely.
  If you leave out `notice`, the site shows a standard sentence instead.
- **TBA** marks a single value that is not confirmed, such as the venue name
  or the date of an update. Leave the value empty and the site shows "TBA".
- **`status`** must be one of three words:
  - `pending`: nothing published yet; shows "Coming soon".
  - `partial`: some confirmed information is published, more will follow.
  - `available`: the section is complete.

To publish a section: write its text below the header, change `status` from
`pending` to `partial` or `available`, and delete or update the `notice` line
so it no longer says the information is missing.

## Making a change

### Which branch to use

Always start from the `main` branch, the one GitHub opens by default: it holds
what the live site shows. You never change `main` directly. Each change is
proposed as a pull request to `main`, and once it is merged the live site
updates within a few minutes.

If you do not have write access to the repository, GitHub copies the
repository to your account (a "fork") when you edit a file, and the steps
below still end in a pull request to `main`.

### Edit a file

Based on GitHub's guide,
[Editing files](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files).

1. On the repository page on GitHub, check that the branch menu at the top
   left of the file list shows `main`, then click
   through the folders to the file, for example `src` → `content` → `pages` →
   `programme.md`. GitHub shows the header of a page file as a small table.
2. Click the pencil icon (**Edit this file**) at the top right of the file. If
   a small menu opens instead, choose **In place**.
3. Make your change. Use the **Preview** tab to check the text.
4. Click **Commit changes...** at the top right.
5. In the window that opens, write a short description of what you changed,
   for example "Add venue name". GitHub may fill in a suggestion after a
   moment; check it, and replace it if it does not describe your change.
6. Choose **Create a new branch for this commit and start a pull request**.
   GitHub suggests a name for the new branch; you can keep it. (Without write
   access, GitHub shows no choice here and uses your fork.)
7. Click **Propose changes**. On the **Open a pull request** page, check that
   `base:` shows `main`, then click **Create pull request**.

### Add a file

For a new update or past edition:

1. Open the folder, for example `src/content/updates`.
2. Click **Add file** → **Create new file**.
3. Type the file name, for example `call-for-papers-open.md` for an update or
   `2021.yaml` for a past edition. Use lowercase letters, numbers and hyphens
   only.
4. Write the content, copying the layout of an existing file in the same
   folder.
5. Continue from step 4 of [Edit a file](#edit-a-file).

### Delete a file

1. Open the file.
2. Click the **...** menu at the top right of the page and choose **Delete
   file**.
3. Continue from step 4 of [Edit a file](#edit-a-file).

## Getting a change published

Every change goes through a **pull request**: a proposed change that the owner
reviews before it is accepted.

1. After you create the pull request, GitHub runs an automatic check on it.
   After a minute or two the pull request shows a green tick (**All checks
   have passed**) or a red cross (**Some checks were not successful**).
2. The owner reviews the change and, if it is correct and the check is green,
   merges it.
3. A merged change goes live within a few minutes. GitHub does not allow a
   pull request to be merged while its check is red.

A change that fails the check is never published: the live site keeps showing
the last version that passed.

### If the check fails

1. On the pull request, click **Details** next to the red cross.
2. Look for a line that starts with something like
   `[InvalidContentEntryDataError]` or `[DataCollectionEntryParseError]`. The
   lines after it name the file and the field that is wrong, for example:

   ```text
   pages → venue data does not match collection schema.
     status: Invalid option: expected one of "pending"|"partial"|"available"
   ```

   This means: in `src/content/pages/venue.md`, the `status` value is not one
   of the allowed words.

3. Common causes:
   - A misspelt word, for example `status: avialable`.
   - A misspelt field name, for example `stauts:` (the message says
     "Unrecognized key").
   - A date that does not exist or is not written as year-month-day, for
     example `2027-02-30` or `15/01/2027`.
   - A missing `---` line, a missing colon, or wrong indentation in a `.yaml`
     file.
4. Open the file **on your pull request's branch** (the pull request page
   shows its name under the title), fix it, and commit again to the same
   branch. The check runs again automatically.

If you cannot find the problem, ask the owner and link the pull request.

## Undoing a change

If a merged change was wrong, undo it with GitHub's **Revert** button, as
described in
[Reverting a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/reverting-a-pull-request):

1. Open the merged pull request (the **Pull requests** tab, then **Closed**).
2. Click **Revert** near the bottom of the page.
3. GitHub creates a new pull request that undoes the change. Merge it as
   usual.

You can also fix a mistake by making a new change that corrects the file.
