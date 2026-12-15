# Theme + content map: "Projector" (for approval)

Stack: same as your Stagger recreation: Vite + SCSS (`o-/m-/a-` naming, `_tokens.scss`) + GSAP/ScrollTrigger + Lenis, Vercel. One-page home first; About/Work/Contact content lives on it as sections.

## Theme idea: "the beam"
The agency is called Projector, so the one big idea is **light thrown onto a surface**: a soft beam that follows the cursor in the hero, work images that "switch on" as they scroll into the beam, and a countdown-style preloader like an old film leader. Monochrome like their brand, plus **one** lamp-warm accent.

## Tokens (proposal)
| Token | Value | Borrowed from |
|---|---|---|
| Paper | `#F2F2EE` | Stagger |
| Ink | `#161717` | Stagger |
| Grey | `#888888` / `#E4E4E4` | Projector's own |
| Accent (lamp) | `#FFB21E` (one accent only; alt: Webpop pink `#F20056`) | Webpop amber, warmer |
| Display font | **Montserrat** 300/600/800 (closest free match to their Gotham; swap to Gotham if client has a web licence) | Projector brand |
| Label font | **IBM Plex Mono** 400 uppercase, small, tracked | Mulroy / Webpop mono captions |
| Motion | Lenis smooth scroll, `expo.out` reveals, 0.8–1.2 s | Stagger |

## Section map
| # | Section | Design borrowed from | ← Client content | Status |
|---|---|---|---|---|
| 0 | Preloader: film-leader counter 0→100, "P R O J E C T O R" letter-spaced | Mulroy (spaced word + big counter), TCR (counter + grid lines) | Name | ✔ |
| 1 | Header: logo left, About/Work/Blog/Contact, pill "Call us" button, hides on scroll down | Volks (pill button, clean nav) | Logo, nav, phone | ⚠ logo SVG |
| 2 | Hero: huge "Hello, we are Projector." on ink, cursor-led light beam (canvas glow) over the reel video | Mateen Khalid portfolio (giant name), FedEx (glow on dark) | H1, intro line, Kuro reel (Vimeo) | ⚠ ok to re-host video? |
| 3 | Intro statement: words light up as you scroll | Mateen Khalid / TCR scroll-scrub statements | "We help small businesses grow. … We simplify the complex." | ✔ |
| 4 | Selected work: 6 cards fanned/tilted then straightening (Stagger hero cards), giant client name behind each (Volks 238 px names), mono caption with the one-liner | Stagger + Volks | 6 case studies | ⚠ hi-res images; ⚠ show CMP? |
| 5 | Three areas: Thinking / Creative / Implementation as a pinned 3-step with thin technical-drawing lines and numbered labels | BuyFrame (line drawing, uppercase headings) | "Our offer" three-area text | ✔ |
| 6 | Why us: 4 numbered rows, mono numbers, hover lights row in accent | Webpop "Why choose" list | 4 "Why us" points | ⚠ "16 years" vs "23 years" |
| 7 | History: 2003 → today sheet layout, big year, mono captions | Mulroy "sheet" pages | Our history text, founder Phil Lowery | ✔ |
| 8 | Team: text + "team of 9" stat counter, Union Room note | Webpop stats | Our team text | ⚠ no photos (text-only unless client sends) |
| 9 | Testimonial: big quote on paper, serif-free, mono name line | TCR testimonials | Daniel Harrison quote | ⚠ company name |
| 10 | Ticker marquee: "Thinking · Creative · Implementation · Branding · Advertising · Digital · Photography · Animation" | Stagger o-ticker | Disciplines from "Our offer" | ✔ |
| 11 | Contact CTA: huge "Give us a call" + phone as giant link, form (Name, Email, Telephone, Summary) | Appetite Creative prefooter (big button, warm bg) | Contact text, form | ⚠ form endpoint |
| 12 | Footer: address, company no., socials, legal links | Stagger footer | Footer content | ⚠ Basin vs Wharf |
| — | Blog | — | not read | ✖ off for now |
| — | Case-study detail pages | — | not read | ✖ phase 2 |

## Questions for the client (blocking ⚠)
1. Logo as SVG + favicon.
2. Hi-res project images; OK to re-host the two Vimeo reels?
3. Show the password-protected CMP project publicly?
4. "More than 16 years" → update to match 2003 founding?
5. Daniel Harrison's company name.
6. Address: "St Peter's Basin" or "St Peters Wharf"?
7. Contact form: send to info@yourprojector.com via which service (Formspree / Netlify / their own)?
8. Gotham web licence, or happy with Montserrat?
9. Privacy Policy / Terms text.

Until answers arrive I build with the current site's images/logo as stand-ins, marked `TODO` in code.
