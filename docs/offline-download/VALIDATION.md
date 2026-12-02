# Offline download — validation and release status

Prepared 2 December 2026. Status: **customer preview; purchase unavailable**.

## Completed checks

**25 automated checks passed:** 18 existing source tests and seven checks on the packaged customer HTML.

| Area | Verified scope |
| --- | --- |
| Dates and records | Whole-day arithmetic, leap dates, overlaps, April 2024 transition logic, rolling windows and review-period boundaries |
| Backups | Supported version 1 records, incomplete drafts, validation of malformed data and stripping undocumented fields |
| Reports | Escaping of HTML, CSV formula neutralisation, no mutation of records during export |
| Builds | Standalone source build and script syntax; existing preview and guidance build checks |
| Customer packaging | Four-file allowlist; licence included separately and inside HTML; original storage key absent |
| Customer start | Blank travel and permission records; no original browser records loaded automatically |
| Customer behaviour | Save and simulated reopen, explicit JSON import, CSV/report output, rejection of malformed JSON and visible storage-unavailable warning |

The customer behaviour checks execute the delivered script with a small simulated DOM. **They are not tests in an actual browser.** None of these checks establishes legal accuracy, eligibility or market demand.

## Provenance

The customer preview was built from the existing local working copy based on commit `f3a02bb6d8d086ea03da516cb450809dd72effdc`, including unpublished local improvements. It is not an exact build of that public commit. No original application files were edited by this packaging task; copied source hashes and the original working-copy status were checked after building.

Packaging changes add the preview notice, quick-start link, embedded MIT notice and a separate offline storage key. Rule calculations and catalogue review dates were preserved. No account configuration, environment file, customer backup or credentials are included in the download.

## Pending before purchase is enabled

| Check | Owner | Required evidence |
| --- | --- | --- |
| Desktop-browser acceptance | Release maintainer | Browser/version; blank start, save/reopen, restore, CSV and report/print results using fictional data |
| Source review | Release maintainer, with qualified review where needed | Review current official sources and record each change; do not infer a full review from the packaging date |
| Purchase and support information | Seller | Published contact, support scope and purchase/refund terms |
| Gumroad delivery | Seller | Test purchase, receipt and exact delivered ZIP opened successfully |
| Paid-release publication | Min Gao | Verified checkout link after the remaining release checks; the pre-launch showcase was authorised on 2 December 2026 |

The in-app policy and targeted Long Residence/Student/Graduate reviews remain dated 3 November 2026; other catalogue entries retain 19 October 2026. There is no automatic rule-update service.

## Release record

At the original packaging checkpoint, no checkout had been created, no real payment had been taken, and no GitHub commit or push had been made. Min Gao subsequently authorised publication of the pre-launch showcase on 2 December 2026. Purchases remain unavailable; enabling purchases is a separate release decision. This documentation update contains no hosted access or payment-configuration changes.
