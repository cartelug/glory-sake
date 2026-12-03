# Wireframe release — 3 December 2026

The owner asked for Glorysake to take bolvah.com's page structure, but not its design. Glorysake now uses that structure. The Dusk look stays: Brighter Sans and Sky Text, the glow field, glass surfaces and the star-and-bird mark. No Bolvah text, images, logo or colours were copied.

## What changed

| Area | Reference structure | Glorysake now |
| --- | --- | --- |
| Header | Logo, three in-page links, Login, Get started | Logo, **How it works / Features / FAQ** (these scroll to sections on the home page from any page), Log in, Get started. On static hosting the buttons are Activities and Try the demo |
| Hero | Contained card: pill, headline, two buttons, four trust points, brand tile | The same layout, using Glorysake's own headline, trust points and a glowing brand tile with activity art |
| Stats strip | Four large figures | 15 ways to practise · 2–5 minutes · 3 countries · UGX 0 to join |
| How it works | Three numbered steps | Join free → Pick an activity → Practise and track |
| Features | Six cards | Chat lounge, daily activities and games, daily free spin, clips and music, marketplace and library, wallet history |
| Trust band | Centred title, four ticked points | No activation fee, rules before you start, points are never money, help with a reference |
| FAQ | Five questions | Five existing Glorysake answers, plus a link to the help center |
| Closing card | Title, line, two buttons | Register now / Try the demo |
| Footer | Compact single row | Brand, links to every public page, ©. The language switch, the animation toggle and the font licence are in a fine-print row |
| Sign-in pages | Split layout with a pitch panel and a form card. Password show/hide | Same layout. The form fields the account API needs are unchanged |
| Document pages | Narrow layout: eyebrow, title, card, notice | Terms, Privacy and Risk use a card with a preview notice. The other pages keep their wider content |
| Member area | Grouped sidebar with a fold-out tasks menu, top bar with balance, bell and avatar | Same layout. Quick-start buttons in the fold-out menu open activities directly. On phones the sidebar opens as a drawer |
| Dashboard | Total card, balance cards, per-activity earnings grid, "Like what you see?" card | Total sample credits, eight balance cards, a tile for each activity, progress and daily goals, and a demo call to action |

The code is in `frame.js` and `frame.css`, and `app.js` uses it. The old phone-menu hero and the bottom navigation were removed. Every page and activity is still reachable.

## Boundaries kept

The reference structure includes an activation step, a casino and loans/investments. In Glorysake these are replaced with free equivalents or left out:

- The activation step became "Pick an activity".
- The casino card became the daily free spin, which never takes a stake.
- Loans and investments became the marketplace and library.

Withdrawals still show UGX 0 and stay switched off.

## Validation

- `npm test`: 89 of 90 passing, including 8 new tests in `tests/frame.test.mjs`. The one failure is the existing Docker payload test. On Windows with Node 22 its file copy fails with `ENOTDIR`. It failed the same way before this change, and CI runs Node 24 on Linux.
- `npm run build`: passed.
- Browser checks on the local server:
  - 1366, 1280 and 375 px widths.
  - 28 routes at 1280 px, with no console errors and no horizontal overflow.
  - Interactions checked: section links from home and from other pages, the mobile menu, the member drawer (including Escape to close), the tasks fold-out and its quick start, password show/hide, Kiswahili labels, and a free spin updating the dashboard totals.
