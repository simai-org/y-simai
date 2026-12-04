# Instructions for agents maintaining the Y-SIMAI website

This file is for any coding agent (Claude Code, Codex, Copilot, Cursor, ...). `CLAUDE.md` only points here. Humans should read `README.md`.

## What this is

The website of Y-SIMAI, the Commissione SIMAI Giovani (young researchers' committee of SIMAI, the Società Italiana di Matematica Applicata e Industriale). Published at https://simai-org.github.io/y-simai/ from the public repository `simai-org/y-simai`.

- Static site built by GitHub Pages with Jekyll 3.10 (the `github-pages` build: no custom plugins, no Gemfile needed).
- Built by `.github/workflows/pages.yml` on every push to `main` and every night, so that seminars and events move from "Upcoming" to "Past" without anyone touching the repository. `assets/js/site.js` does the same check in the browser, in case a nightly build is skipped.
- English is the default language (pages at `/`); Italian pages are under `/it/`. The language switch in the header links each page to its other-language twin.

## Where content lives

| Content | File(s) | Notes |
|---|---|---|
| Seminars | `_seminars/YYYY-MM-DD-surname.md` | one file per talk; template `templates/seminar.md`; abstract in the body |
| Events | `_events/YYYY-MM-DD-short-name.md` | one file per event; template `templates/event.md` |
| Members | `_data/members.yml` | photos in `assets/people/` |
| Institutions (map on the People page) | `_data/institutions.yml` | `name` must match `affiliation` in `members.yml`; map code in `assets/js/map.js` |
| Working groups | `_data/working_groups.yml` | names must match `members.yml` exactly |
| All fixed texts (both languages) | `_data/i18n.yml` | keys `en` and `it` must stay in sync |
| Page structure | `_includes/pages/*.html` | shared by both languages |
| Page stubs | `*.html` (English), `it/*.html` (Italian) | only front matter; rarely touched |
| Cards, dates, calendar | `_includes/item.html`, `date-text.html`, `cal-vars.html`, `ics-event.html` | |
| Calendar feed | `calendar.ics` | all seminars and events; subscribe link on the Seminars and Events pages |
| Style | `assets/css/style.css` | colours from the Y-SIMAI logo |

## Recipes

### Add a seminar
1. Copy `templates/seminar.md` to `_seminars/YYYY-MM-DD-surname.md` (date of the talk).
2. Fill in title, speaker, affiliation, date, `time` (quoted, Italian time, e.g. `"16:00"`), `duration` in minutes or `end_time`, `gda` (the SIMAI activity group of that month, if known), `join` (Zoom/Teams link). Abstract in the body, as given by the speaker. Do not translate titles or abstracts.
3. Delete unused lines. After the talk, add `slides` and `recording` links if the speaker agrees.

### Add an event
1. Copy `templates/event.md` to `_events/YYYY-MM-DD-short-name.md` (first day).
2. Write `title`/`summary` in English and `title_it`/`summary_it` in Italian. If one language is missing, the other is shown.
3. `category` must be one of the keys under `categories` in `_data/i18n.yml`; add the key in both languages to create a new one.
4. Multi-day events: `end_date`. Events with a fixed time: `time` and `end_time` (quoted). A deadline (registration, abstracts): `deadline` plus `deadline_label` / `deadline_label_it`.
5. `info` is the link to the official page of the event. Do not use the field name `url` (Jekyll reserves it).

### Add, change or remove a member
Edit `_data/members.yml` (keep the list ordered by chapter, then surname) and, if needed, the names in `_data/working_groups.yml`. Put the photo in `assets/people/firstname-lastname.jpg` (square, about 400x400 px, under 200 KB). With no photo the site shows initials. If the member's `affiliation` is not yet in `_data/institutions.yml`, add it there with its coordinates (look the institution up on openstreetmap.org; do not guess coordinates), otherwise the member is not on the map. Removing a member means deleting their entry and their name from the working groups, with no note about it anywhere on the site.

### Change a fixed text
Edit `_data/i18n.yml` in both `en` and `it`.

## Writing rules

- Factual and short. Say what happens, when, where, who organises it, and for whom. No slogans, taglines or mission-statement language.
- Never write phrases like "new voices for ...", "shaping the future of ...", "a vibrant community", "bridging the gap", "empowering", "cutting-edge", "unlock", "journey", "passionate", "at the forefront", or exclamation marks. No emojis.
- Never invent anything: no placeholder seminars, sample events, made-up dates, speakers, numbers or quotes. If something is not decided, leave it out.
- Describe SIMAI and Y-SIMAI only with what is in the SIMAI announcement (https://www.simai.eu/simai-istituisce-la-commissione-simai-giovani-y-simai/) or what the committee has decided to make public.
- Internal material (meeting minutes, to-do lists, who left the committee, open discussions, names of people to contact) never goes on the site, even if it is in the request context. Ask the person who gave it to you what is public.
- No personal e-mail addresses. The only public contact is y-simai@simai.eu.
- Italian text: natural Italian, not a word-by-word translation of the English.

## Check before pushing

Build locally if Ruby is available:

    gem install jekyll -v 3.10.0 kramdown-parser-gfm webrick
    jekyll build
    jekyll serve --baseurl /y-simai

Then open http://127.0.0.1:4000/y-simai/ and check the page you changed in both languages. Without Ruby, push and check the "Build and deploy" run in the Actions tab; a failed run sends an e-mail and leaves the previous version online.

Liquid pitfalls already hit: no `{` or `}` inside Liquid strings; times must be quoted (`"16:00"`), because YAML reads an unquoted `16:00` as a number (the templates handle it, but quoting is clearer); files whose date is in the future are shown only because `_config.yml` has `future: true`.

## Repository rules

- Work on `main` with small commits that say what changed ("Add seminar of 18 Feb 2027 (Rossi)").
- Do not add build tools, package managers, frameworks or JavaScript libraries. The site must stay buildable by GitHub Pages with no configuration. The one exception is Leaflet 1.9.4 (BSD-2-Clause), copied into `assets/vendor/leaflet/` for the map on the People page; its map tiles come from OpenStreetMap (attribution shown on the map). Do not load scripts from CDNs.
- Do not rename the page stubs or change permalinks: other sites and calendar subscriptions link to them.
