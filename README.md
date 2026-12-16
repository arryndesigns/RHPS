# The Rocky Horror Show — fictional theatre website concept

A promotional website template built entirely using HTML, CSS and vanilla JavaScript. It imagines a live Halloween-season staging of Richard O’Brien’s stage musical, with original visual design, concept imagery, fictional performers and an interactive ticket booking journey.

**This is an unofficial design demonstration. It is not an actual or authorised production, is not affiliated with the musical's producers or rights holders, and is not selling tickets.** All event specifics (cast, venue, dates, prices, packages, seating plan and availability) are invented. No official logo, publicity photography, script, score, song lyrics or actual performer images are included.

## Launch locally

Extract the ZIP, then open its folder in VS Code. Use the Live Server extension on `index.html`, or start a static web server from the project directory:

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000`. No package installation, React, build process or API keys are needed.

## Upload to GitHub and deploy on Vercel

1. Create a new GitHub repository and clone it to your computer using GitHub Desktop.
2. Copy all the extracted website files into the cloned repository folder. **Make sure the actual repository root contains index.html, vercel.json, css, js and images.** Do not put them into a second nested folder.
3. Review and commit the files in GitHub Desktop, then push origin.
4. Import the repository into Vercel, select **Other** as the framework preset, leave the Root Directory as the repository root, skip the Build Command and use `.` as the Output Directory.
5. The supplied `vercel.json` explicitly tells Vercel to serve the root folder, with clean URLs.
6. Click Deploy. Share your production domain rather than a deployment-specific URL if you want people to view it without signing in.
7. Subsequent commits and pushes to the production branch trigger a new deployment if your Vercel project has Git integration enabled.

Vercel configuration documentation: https://vercel.com/docs/project-configuration/vercel-json and https://vercel.com/docs/builds/configure-a-build

## Site pages

| Page | Purpose |
| --- | --- |
| index.html | Promotional main page with hero, audience experience, featured cast, performance list and packages |
| show.html | Story, information about the stage musical and imagined production |
| cast.html | Eight fictional principal cast profiles and click-to-expand biographies |
| audience.html | Participation traditions, optional dress-up, dancing, respectful callbacks and approved-prop etiquette |
| tickets.html | Six dates/showtimes, three seating bands, optional upgrade packages, a selectable 90-seat chart, unavailable seats, live price summary |
| checkout.html | Read-only fictional customer, review booking and simulate confirmation |
| visit.html | Venue information, accessibility guidance and FAQs |
| 404.html | Custom not-found page |

## Pricing and functionality

- Premium stalls: £59.50.
- Standard stalls: £42.50.
- Dress circle: £29.50.
- Admission only: no add-on fee.
- Party package: +£12 per ticket.
- After Dark package: +£28 per ticket.
- Choose up to eight demo seats on a single performance; selecting a different performance clears the current seat selection.
- Simulated unavailable seats are generated deterministically for each date.
- Booking state uses browser-local storage under `rocky-horror-demo-booking-v1`. It is not shared between people, devices or browsers.
- Checkout displays a demo reference and clears the selection. It never charges money, sends an email, stores an actual order or locks seats for other visitors.
- Ticket prices, event details and package names are placeholders. Don't use this prototype as a real ticketing system.

## File structure

```
index.html
show.html
cast.html
audience.html
tickets.html
checkout.html
visit.html
404.html
css/styles.css          Main responsive design system
js/data.js              Event, performances, cast, packages, bands, seat logic
js/components.js        Shared header and footer
js/main.js              Booking storage, validation, pricing, shared content
js/tickets.js           Interactive booking and seat selection
js/checkout.js          Demo checkout and confirmation
images/                 Self-contained WebP promotional imagery and favicon
vercel.json
robots.txt
.gitignore
README.md
```

## Make it your own

- Change typography, colours, spacing and page layouts in `css/styles.css`.
- Edit performance times/dates, prices, cast biographies, package details, and seating rows in `js/data.js`. For a different production, also update explanatory copies, price bands, page titles and image alt text in the HTML pages.
- Edit shared links, brand and disclosures in `js/components.js`.
- Adjust shared pricing and local booking state in `js/main.js`.
- Replace `images/` files to change the design concept. All imagery is local.
- Add pages with a new HTML file, reusing the shared script includes and header/footer placeholders.

## Visual assets

Generated using the built-in image-generation tool for this fictional project. Optimised locally as WebP.

- images/hero.webp — original stage-level promotional photograph concept: dark Victorian proscenium stage, crimson velvet curtains, a white spotlight on a vintage microphone, violet and red haze and distant, fully clothed rock musicians in silhouette.
- images/audience.webp — original editorial concert photograph concept, audience in a small theatre enjoying a performance with red and violet stage lighting.
- images/cast-alex.webp, cast-jamie.webp, cast-ellie.webp, cast-nico.webp, cast-mara.webp, cast-ruby.webp, cast-theo.webp, cast-marcus.webp — eight distinct fictional adult performer headshots, from a generated 4-by-2 contact sheet with a deep burgundy background and dramatic red rim lighting. All are invented, wearing original theatrical clothing without official character or real performer likenesses.
- images/favicon.svg — original type-based initials favicon.

## Reference notes

The stage musical is credited to Richard O’Brien (book, music and lyrics), as documented by Concord Theatricals: https://www.concordtheatricals.com/p/2180/richard-obriens-the-rocky-horror-show

Audience participation examples are paraphrased from guidance on live-stage traditions, including:
- Rocky Horror stage participation and prop list: https://www.ginpro.org/ewExternalFiles/Ginpro-Rocky%20Horror%20Show%20-%20Prop%20List.pdf
- Example stage production audience information: https://img1.wsimg.com/blobby/go/4da93508-8e7c-4f2d-af1d-eb87f740ef14/the%20rocky%20horror%20show.pdf#page=4

Actual rules vary. This concept never encourages throwing objects, open flames, water sprays, harassment or unsafe activity, and stresses that props and cues require venue approval. No show script, lyrics or specific copyrighted dialogue has been copied.

For publishing the demo, noindex and robots.txt discourage crawling, but do not restrict access. To use the website for a real event, obtain the appropriate production and promotional permissions, replace all sample information, and implement secure server-side seat inventory, checkout, accessibility and privacy processes.

## Verification

JavaScript syntax, linked files, local images, demo performance and seat data, availability validation, selection persistence, package pricing and booking totals were tested in the workspace. The managed preview relay was unavailable, so full visual browser testing and a live Vercel deployment have not been completed.
