# BRD Digital Footprint Intelligence — Master Specification

**Status:** Footprint Workspace v1 implemented on the static preview branch; static QA passed; Android/browser runtime QA remains pending.  
**Target:** Static, mobile-first BRD module with strict Rp0 operation.  
**Primary rule:** A result is useful only when its source, method, timestamp, and limitations can be shown.

## 1. Product vision

BRD Digital Footprint Intelligence is a guided investigation workspace for reviewing a person's own digital footprint or information the operator is authorized to investigate. It combines four identity inputs in one case:

1. Phone number
2. Email address
3. Username / handle
4. Name and known public aliases

The product must feel like a serious security investigation console, not a fake “scan the entire internet” button. It should show what was actually checked, what was found, what remains unchecked, and where the evidence came from.

Working experience:
- One case workspace with four identity panels.
- A progress view that distinguishes local analysis, manual public-source checks, and unavailable sources.
- Evidence cards with source URL, retrieval time, match type, excerpt/context, and confidence rationale.
- A relationship view that connects findings only when evidence supports the link.
- A report that can be exported locally, without account creation or server storage.

## 2. Non-negotiable Rp0 and privacy rules

- Rp0 is absolute. No paid API, subscription, credit, trial requiring payment details, metered service, overage, paid hosting, paid proxy, paid data, or automatic upgrade.
- Never request, enter, store, or transmit payment/billing details.
- If a service's price, free quota, account requirement, or billing risk is uncertain, do not integrate it.
- No server, database, login, analytics, cookies, third-party scripts, or remote libraries for the initial module.
- No automatic upload of any input, evidence, file, or report.
- No automatic outbound requests from the tool. External searches are presented as clearly labeled links and require a deliberate user click; before opening, explain that the search provider will receive the query.
- Keep case data in page memory by default. Clear it when the user closes/resets the case. Do not persist it in localStorage or IndexedDB without a separate privacy review.
- Never collect passwords, OTPs, session cookies, access tokens, private messages, contact books, or recovery answers.
- Do not enumerate whether a private account exists through password-reset, sign-up, or login flows.
- No private-account access, bypassing platform controls, mass scraping, covert tracking, or attempts to identify a live phone location.
- If an operation could create costs or expose data unexpectedly, stop rather than improvise.

## 3. Four identity modules

### 3.1 Phone Number Footprint

Potential safe functions:
- Normalize formatting locally and preserve the original input only in the current case.
- Explain country calling code and format validity only when a bundled, license-approved offline metadata library is selected and tested. Otherwise provide conservative format checks and clearly label them as basic.
- Generate optional public web-search links for the exact number and normalized variants. Do not auto-open them.
- Record user-reviewed public mentions, public marketplace listings, public scam reports, and official public references as evidence.
- Separate a public report/mention from proof of ownership or wrongdoing.

Not allowed:
- Subscriber lookup, SIM registration lookup, private telco records, OTP or account-recovery enumeration.
- Live location, BTS triangulation, Wi-Fi tracking, or identifying the active serving cell from a number.
- Claiming operator, owner, address, or location without a reliable public source.

### 3.2 Email Footprint

Potential safe functions:
- Local syntax/format checks.
- Generate optional exact-match public search links; the user must choose to open them.
- Record public pages/documents that visibly contain the email, with context and date.
- Provide a separate link to the official HIBP browser search, without pre-filling the email. Explain that the user enters it directly on HIBP and that BRD does not receive the result.

HIBP decision:
- The current HIBP documentation says Pwned Passwords range API is free and unauthenticated, while authenticated account-breach APIs require an API key and availability depends on subscription. The current plan page lists paid Core API access.
- Therefore BRD must not integrate HIBP account-breach API or claim automated breach checking for an email at Rp0.
- Pwned Passwords checks passwords, not email-account breach history. It is not a substitute for email footprint search.
- Do not ask users to paste a password into the footprint case. A separate future password-safety tool would require its own privacy review.

Not allowed:
- Checking account registration by triggering password-reset/sign-up flows.
- Using leaked credential dumps, stealer logs, private breach databases, or purchased datasets.
- Stating that an email appearing in a public page proves an account exists on a platform.

### 3.3 Username Footprint

Potential safe functions:
- Local normalization of a public handle and user-supplied variants.
- A curated directory of public profile URL patterns may be bundled only after each entry's source, license, and maintenance status is reviewed.
- User-clicked links to public profile pages and exact-match web searches.
- Manual evidence capture with source URL and match rationale.

Engine research:
- Maigret is MIT-licensed and has no-API-key CLI operation, but it requires Python and makes requests to many external sites. It is not directly embeddable in the static BRD page and would violate the no-automatic-network rule if silently run inside BRD. Candidate for separate, explicitly user-operated local-engine research only.
- Sherlock is MIT-licensed and actively maintained in the current research snapshot. It is also a Python CLI that checks external websites, so it is not a direct static-site integration. Any future use must be opt-in, local, and separately cost/privacy tested.
- WhatsMyName's original WebBreacher repository was archived on 9 November 2026 and is read-only. Do not treat it as an actively maintained primary engine. Its CC BY-SA 4.0 dataset has attribution/share-alike obligations; any future reuse requires license review and compliance.
- Third-party websites offering free username scans are not automatically safe or suitable for embedding. Do not send a user's input to them automatically.

Not allowed:
- Claiming a username match proves common ownership.
- Bypassing CAPTCHA, rate limits, blocks, or platform access controls.
- Checking private profiles or attempting login.

### 3.4 Name and Alias Footprint

Potential safe functions:
- Search-query builder for exact name, quoted name, and user-provided public aliases.
- Optional user-selected public search links for news, forums, public documents, and marketplaces.
- Evidence review that separates same-name collisions from stronger contextual matches.

Not allowed:
- Face recognition or identity attribution from a name/photo alone.
- Treating common-name matches as confirmed identity.
- Collecting private addresses, family relationships, or sensitive attributes without a clear lawful basis and user authorization.

## 4. Evidence model and report

Every finding must have:
- Finding ID.
- Identity input type (phone/email/username/name).
- Exact value or safely masked display value.
- Source name and direct URL.
- Source category (official, platform profile, public web page, public report, user-provided).
- Date/time checked, with timezone.
- Match class: exact string, normalized variant, contextual/possible, or unrelated/false positive.
- Evidence excerpt or operator note; avoid copying unnecessary personal data.
- Confidence rationale and limitations.
- Review state: unreviewed, confirmed as page content, rejected, or unresolved.

Confidence labels:
- **Exact string found:** exact text appears in the cited public source; this does not prove account ownership.
- **Strong contextual match:** multiple independent public details support a relationship; still not proof of identity unless authoritative.
- **Possible match:** similarity only; requires human review.
- **Not found in checked sources:** only means the checked sources returned no usable result.
- **Not checked / unavailable:** no result must be fabricated.

Do not use a single percentage score that implies scientific identity certainty. A visual risk/coverage meter may show investigation progress or number of reviewed sources, not likelihood that a person is malicious or that an identity is correct.

Report:
- Executive summary.
- Inputs supplied by the operator.
- Sources actually checked.
- Findings and direct links.
- Confirmed vs possible vs rejected.
- Missing coverage and known blind spots.
- Recommendations focused on protecting the account owner.
- Local export only; no automatic upload.

## 5. Recommended interface direction

Name: **BRD Digital Footprint Intelligence**  
Short label in navigation: **Footprint**  
Visual direction: dark graphite surfaces, restrained mint highlights, Bodas identity used sparingly, clear evidence hierarchy, no excessive neon or fake terminal effects.

Main screen:
1. Case header — “New Footprint Case”.
2. Four input cards — Phone, Email, Username, Name.
3. Source coverage — Local checks / Public search links / Manual review / Unavailable.
4. Findings stream — evidence cards with source, time, match class, and review controls.
5. Relationship board — only evidence-backed links.
6. Export panel — local report, clear case, privacy reminder.

Mobile behavior:
- One-column cards and large touch targets.
- Sticky case summary kept compact.
- No multi-tab workflow required for the main task.
- Heavy scans are not run in the browser.
- Clear progress and cancel controls for any future local processing.

## 6. Source and capability classes

| Class | Meaning | Allowed initial use |
|---|---|---|
| A — Local | Computation entirely in browser, no network | Yes, after QA |
| B — User-directed public source | Opens an external page only after explicit click and warning | Yes, as a link; never auto-submit |
| C — Official public dataset/API | Only after free terms, quotas, licensing, privacy, and billing are verified | Not approved yet |
| D — Local external engine | User runs a CLI separately on their own device; BRD imports the output only after review | Research only |
| X — Paid/private/unsafe | Paid API, private database, account enumeration, bypass, covert tracking | Prohibited |

A source is not approved merely because it has an open-source client or a “free” website. Review source ownership, license, current maintenance, quotas, request behavior, and data handling separately.

## 7. Implementation plan

### Stage 0 — Research and specification
- Completed in planning: define four identity types, source classes, privacy model, evidence model, and UI direction.
- Continue validating candidate sources, licenses, maintenance, and terms before selecting any bundled data.
- No code or deployment in this stage.

### Stage 1 — Static local workspace
- Four identity input panels.
- Local validation and normalization.
- Case state held in memory only.
- Manual evidence entry and source links.
- Evidence labels, review states, local report export.
- No automatic scanning and no outbound requests.

### Stage 2 — Curated public-source directory
- Add only verified public-source links and profile patterns.
- Keep source metadata (owner, purpose, license/terms, last reviewed date).
- User explicitly chooses which external search to open.
- Test false positives and stale links.

### Stage 3 — Optional local-engine evaluation
- Evaluate Maigret and Sherlock on a separate device/environment.
- No cloud runner, hosted API, paid compute, or automated BRD-side requests.
- Validate Android practicality, installation size, request rate, site terms, and data handling.
- Do not promise phone-browser execution until actually demonstrated.

### Stage 4 — Additional data sources
- Consider official datasets only if Rp0 access, license, quota, privacy, and no-billing behavior are proven.
- If any requirement is unclear or changes, keep the source disabled.

### Stage 5 — QA and release gate
- Test exact matches, punctuation/Unicode, country code variants, common names, false positives, no results, unavailable sources, invalid links, cancellation, reset, and local export.
- Verify no unexpected network requests, no persistent storage, no secrets in logs, and no input leakage.
- Test Android Chrome first; desktop separately.
- Release only after actual runtime QA and cost gate pass.

## 8. Initial feature decision

| Feature | Decision | Reason |
|---|---|---|
| Four identity inputs in one case | Planned | Core product experience |
| Local formatting/normalization | Planned | Rp0 and private |
| User-directed public search links | Planned | No embedded API; explicit user action |
| Evidence ledger and confidence labels | Planned | Prevent fabricated/overstated findings |
| Local report export | Planned | No server storage |
| Automated email breach API | Rejected | Paid API requirement |
| Password-reset account enumeration | Rejected | Privacy and abuse risk |
| Automatic phone location/BTS tracing | Rejected | Not possible from number alone and invades privacy |
| Embedded Maigret/Sherlock scan in static page | Rejected for initial release | Requires external requests and non-browser runtime |
| Maigret/Sherlock separate local evaluation | Research only | Possible future opt-in workflow |
| WhatsMyName original dataset as active primary engine | Rejected | Original repository archived in Nov 2026 |
| Paid APIs, data brokers, proxies, hosted engines | Prohibited | Rp0 rule |

## 8A. Implemented Footprint Workspace v1 (13 December 2026)

The first static implementation is now present in index.html, assets/js/app.js, and assets/i18n/strings.js.

Implemented:
- Dedicated Footprint navigation/page, responsive identity cards and six-item mobile navigation.
- Four inputs: phone, email, username, and name/aliases.
- Local-only format normalization and conservative validation; no lookup occurs while typing.
- User-generated Google exact-match links. Username mode prepares platform-scoped Google searches for Instagram, Facebook, TikTok, X, YouTube, Reddit, GitHub, and LinkedIn.
- Each search link opens only after a per-link confirmation that explains the entered value is sent to the external search provider.
- Official portal shortcuts to AduanNomor, Have I Been Pwned, and CekRekening. These shortcuts do not carry the entered identity values and do not auto-submit forms.
- Manual evidence ledger with HTTPS-only source URL, title, match type, short note, and local timestamp.
- Local text report export initiated by the user.
- Case reset clears all inputs, generated links, and evidence from page memory.

Explicit non-capabilities:
- No universal internet scan, no automatic result retrieval, no account registration enumeration, no breach API, no reverse phone lookup, no owner attribution, no geolocation/BTS tracking, and no scraping.
- Search result links are search helpers, not evidence. The user must inspect a result and add it manually to the evidence ledger.
- Case data is not persisted. Reloading the page discards it.

## 9. Acceptance criteria

The module is not “done” until:
- It works without login, server, paid API, or persistent storage.
- All four input types can be handled in one case.
- Each finding links to a source actually reviewed.
- Exact match is never presented as identity proof.
- “Not found” is scoped to sources actually checked.
- No account enumeration, private data access, covert location, or automatic uploads occur.
- All outbound navigation is user-initiated and preceded by a clear data-sharing warning.
- Local report export works on Android Chrome and is manually verified.
- Static and runtime QA results are recorded honestly.
- The cost gate remains Rp0; if not verifiable, the feature is paused.

## 10. Research references

Checked 13 December 2026:
- HIBP API documentation: https://haveibeenpwned.com/API/v3
- HIBP subscription page: https://haveibeenpwned.com/Subscription
- HIBP Pwned Passwords: https://haveibeenpwned.com/Passwords
- Maigret upstream: https://github.com/soxoj/maigret
- Sherlock upstream: https://github.com/sherlock-project/sherlock
- WhatsMyName original repository: https://github.com/WebBreacher/WhatsMyName
- Google Search operators: https://support.google.com/websearch/answer/2466433
- Common Crawl access: https://www.commoncrawl.org/get-started

Research findings:
- HIBP Pwned Passwords API is free and does not require an API key; account breach search API access is authenticated and subscription-dependent. Browser search remains a user-directed external option, not an embedded BRD API.
- Maigret is MIT licensed and does not require API keys for its CLI, but checks external websites and requires Python; site checks can break and need maintenance.
- Sherlock is MIT licensed and a Python CLI checking external social sites; it is not a static browser library.
- WhatsMyName's original repository was archived on 9 November 2026 and is no longer maintained. Dataset reuse requires CC BY-SA 4.0 compliance.
- Google exact-match and site operators are suitable for user-directed manual searches, not an API guarantee.
- Common Crawl data is free to access, but processing large crawl data is not a practical first-stage mobile feature and must not be described as a live people-search engine.

**Important:** This specification records a realistic product plan, not a claim that any automated scan, dataset integration, or runtime test has already been implemented.


## 10. SOCMINT platform scope
Untuk analisis konten publik TikTok, Instagram, dan Facebook, gunakan spesifikasi khusus `docs/SOCMINT-MASTER-SPEC.md`. Dokumen itu menjadi acuan modul public profile/content, evidence, cross-platform correlation, dan batas platform. Footprint identity inputs tetap mengikuti batas privasi pada dokumen ini.
