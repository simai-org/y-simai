# Y-SIMAI website

Website of Y-SIMAI, the Commissione SIMAI Giovani: https://simai-org.github.io/y-simai/

Built with Jekyll and published by GitHub Pages. Every change pushed to `main` is online after about a minute. The site is also rebuilt every night, so seminars and events move from "Upcoming" to "Past" by themselves.

Instructions for coding agents (Claude Code and others): `AGENTS.md`.

## Add a seminar (from the browser, no installation)

1. Open the folder `templates/` on GitHub, open `seminar.md` and copy its content.
2. Open the folder `_seminars/`, click **Add file → Create new file**, name it `YYYY-MM-DD-surname.md` (date of the talk, speaker's surname, e.g. `2027-02-18-rossi.md`) and paste.
3. Fill in the fields. Put times in quotes (`"16:00"`, Italian time) and paste the Zoom or Teams link in `join`. Write the abstract below the second `---`.
4. Click **Commit changes**. After about a minute the seminar is on the site, with buttons to join and to add it to Google Calendar, Outlook or Apple Calendar.

After the talk you can add the `slides` and `recording` links in the same file.

## Add an event

Same as a seminar, with `templates/event.md` and the folder `_events/` (file name: first day of the event and a short name, e.g. `2027-09-08-yic-2027-special-session.md`). Fields ending in `_it` are the Italian text; if you leave them out, the English text is shown on the Italian pages too.

## Members and working groups

- Members: `_data/members.yml`. Photos go in `assets/people/` (square, about 400x400 px); without a photo the site shows initials.
- Working groups: `_data/working_groups.yml`. Names must be written exactly as in `members.yml`.
- Map on the People page: one point per university in `_data/institutions.yml`. A member appears on the map when their `affiliation` is written exactly as a `name` there. For a new university, add it with its coordinates (search it on openstreetmap.org, right-click the building, "Show address").

## Texts of the pages

All fixed texts, in English and Italian, are in `_data/i18n.yml`. Change both languages.

## Calendar

- Each seminar and event has "Google Calendar" and "Outlook / Apple (.ics)" buttons.
- The Seminars and Events pages have a "Subscribe to the calendar" box: subscribers get every new seminar in their calendar automatically. The feed is https://simai-org.github.io/y-simai/calendar.ics

## If something goes wrong

- The **Actions** tab shows each build. A red run means a file has an error (often a missing quote or a wrong indentation in the lines between `---`); the site keeps the previous version until the error is fixed.
- GitHub pauses scheduled runs in repositories with no activity for 60 days. If the Actions tab says the nightly run is disabled, click **Enable workflow**. Until then, the browser still moves past items to "Past".

## Preview on your computer (optional)

With Ruby installed:

    gem install jekyll -v 3.10.0 kramdown-parser-gfm webrick
    jekyll serve --baseurl /y-simai

then open http://127.0.0.1:4000/y-simai/
