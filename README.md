# Online wedding invitation (demo)

**Live demo:** https://thuigiang2103.github.io/wedding-invitation-demo/?name=Emma%20Clarke

A mobile-first wedding invitation with an opening animation, personal guest links, countdown, schedule, photo carousel and RSVP form. Plain HTML, CSS and JavaScript, no build step.

This is an English demo of an invitation I made for a real wedding. The couple, families, venue and pictures here are fictional.

## Features

- Personal invitation per guest: `index.html?name=Emma%20Clarke`
- Two versions from one page: `?invite=ceremony` or `?invite=dinner`
- `create-link.html` turns a guest list into personal links
- Countdown, calendar and schedule built from `config.js`
- RSVP form that can post to a Google Apps Script web app (off in this demo)
- Respects the reduced-motion setting

## Make it yours

1. Edit dates, venue and schedule in `config.js`.
2. Change the names in `index.html`.
3. Replace the `photo-*` files in `assets/`.
4. Set `RSVP_URL` in `config.js` to collect replies.

Built with AI-assisted coding (Claude).
