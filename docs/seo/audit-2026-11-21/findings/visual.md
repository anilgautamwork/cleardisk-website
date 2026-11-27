# Visual audit cleardisk.app (Chromium, 1440x900 and 390x844; own Playwright script because capture_screenshot.py has fixed 1920/375 viewports)
Screenshots: /private/tmp/claude-502/-Users-mac-hdcopy-personal-mac-clear-website--claude-worktrees-cleardisk-seo-analysis-e9b852/1d98dd4f-64f1-49da-a26f-fd8041cb1274/scratchpad/cleardisk.app-audit/screenshots/ ({home,pricing,features,guide,guides}-{desktop,mobile}[-full].png, menu-mobile-open.png, pricing-mobile-nobanner.png, home-mobile-nobanner.png)

## Works
- Home fold: clear H1, value prop, Download CTA, "Buy for $10", "Free scans... $10 once. No subscription." all visible on desktop and mobile (mobile CTA partly under banner).
- No horizontal scroll on any page (scrollWidth == 390). Body font 17px. Hamburger is a 44x44 summary with aria-label; menu is grouped and readable.
- Consistent header/footer (Product/Learn/Support/Legal) on all pages. Guide has breadcrumb, byline, on-this-page TOC (desktop).

## Findings
1. HIGH - Consent banner covers the fold on every page. Mobile: ~280px of 844px, hides CTA/price copy (home-mobile.png, pricing-mobile.png, guide-mobile.png, features-mobile.png). Desktop: floats over content mid-fold, hides the Download/Buy buttons on pricing (pricing-desktop-full.png) and the guide text. Fix: slim bottom bar (one line + 2 buttons) on mobile, or non-overlay; make Decline/Allow equal weight.
2. HIGH - Pricing page: the price is not in the H1/fold. Mobile fold (pricing-mobile-nobanner.png) shows "One license. No subscription." and no "$10" or Buy button; Buy ClearDisk . $10 is far down, and desktop header "Buy for $10" disappears on mobile (only Download). Fix: put "$10 once" and Buy button in the hero; add Buy to mobile header or a sticky bottom bar.
3. MEDIUM - Mobile header has no Buy action and primary CTA is "Download" only; the home Buy link is a small text link (Buy for $10, 21px tall). Fix: secondary button style, 44px min.
4. MEDIUM - Guides are text walls: 0 images on all 5 pages; guide-mobile-full.png is ~11,200px of paragraphs, plus a 62,800px mobile /guides page (guides-mobile-full.png) and 25,000px desktop. Fix: add an annotated System Settings > Storage screenshot, a System Data category-bar diagram, and a ClearDisk treemap screenshot in the guide; add alt text; collapse /guides lists into category accordions or paginate.
5. MEDIUM - Small tap targets: breadcrumb links 21-30px tall, on-this-page/TOC links 22px, "Privacy details" 26px, "Privacy settings" footer link, footer links ~17px text rows. Fix: padding to reach 44px.
6. LOW - Pricing body copy is grey on near-white and some small gray labels (hero fine print "macOS 15+ ...", footer text ~12px) look low-contrast; measure and darken to 4.5:1.
7. LOW - Pricing page lists are unstyled (no bullets/checks), long dense columns; "Already have a license?" block runs into a second paragraph without spacing. Fix: add check icons and spacing.
8. LOW - Features H1 hyphen-breaks "menu-/bar" on mobile; shorten H1.
9. Note: home hero product mockup is labelled EXAMPLE DATA; it is the only app visual on the site, none on guides.

Nothing visually broken or overlapping besides the banner. Mobile menu open state not tested for outside-tap close.
