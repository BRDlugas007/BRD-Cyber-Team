# BRD Footprint Workspace v1 — QA Record

**Date:** 13 December 2026  
**Branch:** cloudflare-preview  
**Scope:** Static implementation and checks possible through repository source and deployment metadata.  
**Overall:** Static checks passed. Real browser/device interaction QA remains pending.

## Implemented scope
- Four local identity inputs: phone, email, username, and name/aliases.
- Local validation and normalization only.
- Google exact-match search links and platform-scoped username search links.
- Per-link confirmation before external search navigation.
- Direct official-source shortcuts that do not carry identity input values.
- Manual evidence ledger with HTTPS-only source URLs.
- User-initiated local TXT report export.
- In-memory case reset; no persistence.

## Static QA results

| Check | Result | Notes |
|---|---|---|
| assets/js/app.js JavaScript syntax | PASS | Parsed with JavaScript compiler. |
| assets/i18n/strings.js syntax | PASS | Parsed with JavaScript compiler. |
| ID/EN translation coverage | PASS | All keys referenced by HTML exist in both dictionaries. |
| Duplicate HTML IDs | PASS | None found. |
| Footprint route + desktop/mobile navigation | PASS | Page route and both navigation links present. |
| Six-column mobile navigation rule | PASS | Added for six bottom-nav destinations. |
| Network calls in Phase I code | PASS | No fetch, XHR, WebSocket, or sendBeacon calls. |
| Persistent storage in Phase I code | PASS | No localStorage, sessionStorage, or IndexedDB. |
| Dynamic HTML injection in Phase I code | PASS | Dynamic evidence cards use textContent/createElement, not innerHTML. |
| Evidence source scheme | PASS | HTTPS required. |
| Local report mechanism | PASS | Blob + object URL, triggered by user click. |
| Auto-submit | PASS | No form submit behavior. |
| Helper test cases | PASS | 9 cases: phone international/local/invalid, email valid/invalid, username normalization/invalid, name valid, exact-query escaping. |

## Deployment check
- Cloudflare Pages preview deployment ID: e22f19ba-52a2-4c1f-be0d-a839f9bb4806.
- Commit: fdc2642c59f7ec204acc59af19276857cdc1dcb8.
- Branch: cloudflare-preview.
- Deployment stages: queued, initialize, clone, build, deploy — all reported success.
- Preview alias: https://cloudflare-preview.brd-cyber-team.pages.dev
- uses_functions: false; build command empty; no Functions added.
- Production canonical deployment remains on main; this work did not modify main.

## Cost and privacy boundary
- No paid API, subscription, credit, database, server, worker, or third-party SDK added.
- Cloudflare Pages Free documentation lists 500 builds/month and 1 concurrent build; static assets that do not invoke Functions are free/unlimited under Pages pricing documentation. This feature uses static assets only. These plan limits are provider policy, not a guarantee against unrelated account billing.
- The account's full billing profile was not verified in this QA pass. Do not describe the entire Cloudflare account as charge-proof.
- Search providers receive the entered value only after the user opens a generated search link and confirms. Official-source shortcuts do not transmit the BRD input.
- The report contains user-entered identity data; the user controls its download and sharing.

## Runtime QA still pending
This session could not access a connected browser/device session, and the preview URL could not be rendered by the web viewer. Therefore these are **not** claimed as passed:
- Actual Android Chrome rendering and responsive behavior.
- Actual browser confirmation dialogs and new-tab behavior.
- Actual TXT download and file contents on Android.
- Evidence entry/render/reset through the live DOM.
- Desktop browser interaction and accessibility review.

Preview URL for manual review: https://cloudflare-preview.brd-cyber-team.pages.dev/#footprint

## Acceptance boundary
The implementation is suitable for preview review, not yet marked fully QA-closed. No automated scan or identity attribution is provided. A result is reportable only after the user manually reviews the source and records it.


## Follow-up: grouped search output (13 December 2026)

- Updated the result-link presentation into separate **web search**, **platform search**, and **official portal** groups.
- Username platform links render as eight individual cards; the phone/email/name flows render only the applicable groups.
- Added a clear notice that prepared links are not findings; users must inspect sources and record evidence themselves.
- Added Indonesian and English translations for all new labels and notices.

### Follow-up checks
| Check | Result | Notes |
|---|---|---|
| JavaScript syntax | PASS | Compiled with the JavaScript parser. |
| Translation syntax | PASS | Compiled with the JavaScript parser. |
| Existing helper tests | PASS | 9/9 phone, email, username, name, and query-format cases. |
| Group rendering logic | PASS | 8/8 mocked-DOM tests, including eight platform links and invalid-input behavior. |
| HTML duplicate IDs | PASS | None found. |
| HTML translation coverage | PASS | All HTML-referenced keys exist in Indonesian and English dictionaries. |
| Mobile link layout | PASS | CSS stacks link cards into one column at the mobile breakpoint. |
| Network/storage boundary | PASS | No fetch/XHR/WebSocket/sendBeacon or browser persistent storage added. |
| Live Android/browser QA | PENDING | Browser viewer could not access the preview; actual on-device layout, confirmation, and download interactions remain unverified. |

### Deployment and cost boundary
- Changes are on `cloudflare-preview` only; `main` was not modified.
- Preview deployment ID: `fca47223-c4d6-46c0-9252-4e88cbb24864`; final deploy stage: success; `uses_functions: false`.
- Project deployment history showed 178 preview deployment records at the time of verification; one Pages project was listed in the connected account. This is deployment history, not a complete account billing audit.
- No paid search API, API key, payment method, Worker, Function, database, or third-party search SDK was added.
- Automatic full-text identity search remains **not implemented**. The available no-card/free source options checked do not provide a verified, permitted full web-results API suitable for this static site. Common Crawl is an archive/URL index rather than a comprehensive identity search engine; Brave Search API activation requires card details; DuckDuckGo Instant Answer API is not a full search-results API.


## Follow-up: CSP and stylesheet compatibility audit — 24 December 2026

- The main page previously contained one inline `<style>` block and 54 inline `style=` attributes. These were incompatible with the site's `style-src 'self'` policy.
- The Footprint style block and all 54 inline style attributes were moved into `assets/css/base.css` as local stylesheet rules/classes.
- The Metadata Cleaner and QR Reader use Blob object URLs for local image decoding/previews. The CSP `img-src` directive was updated to allow `blob:` in addition to `'self'` and `data:`; no network connection permission was added.
- Re-fetch/static verification on the preview branch: 0 inline style blocks, 0 inline style attributes, 0 inline scripts; local stylesheet reference present; Blob preview source and CSP allowance both present.
- This is a source/configuration audit only. It does not claim that the new CSS appearance, image preview, QR decode, or download behavior was retested in Android Chrome after these CSP changes.
- The repository-wide HTML audit also found 149 unique IDs, no duplicate IDs, and 277 HTML translation references with keys in both language dictionaries at the time of the audit.
