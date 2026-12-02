# My Settlement Record 0.1.1 — validation and release status

Updated 2 December 2026. Early release listed on Gumroad at £5 once, plus applicable checkout taxes. The MIT source remains free.

## Completed checks

- 27 automated checks passed: 18 source tests and nine tests of the packaged customer script.
- Coverage includes absence arithmetic, leap dates, overlaps, transition/rolling-window logic, backup validation, HTML escaping, CSV formula protection, standalone build and blank customer records.
- Two regression tests cover the import status: successful imports report the local save; failed local saves retain a visible warning and leave the imported records available for backup.
- Actual browser checks with fictional data: blank start; 1–8 September 2026 trip gives six whole days; record save/reload; JSON download/import restores the original reference after editing; restoration persists after reload; CSV and readable report include the entered reference.
- Final five-file ZIP opens and matches the local checksum manifest. MIT notice is retained separately and inside the HTML; original browser storage is not read automatically. Customer ZIP, cover, thumbnail, price, support/refund terms and receipt instructions were saved in Gumroad.

## Provenance and rules

The offline package uses the existing local working copy based on f3a02bb6d8d086ea03da516cb450809dd72effdc, including unpublished improvements. It is not an exact build of the public commit. Original source files were preserved. Packaging adds guidance, the embedded MIT notice, a separate storage key and the import-status correction.

Catalogue review dates remain 3 November 2026 for the targeted Long Residence/Student/Graduate entries and 19 October 2026 for other entries. A targeted source check on 2 December revisited the Long Residence and Continuous Residence appendices and the Earned Settlement consultation response. It was not a revalidation of all 33 entries. The app does not determine eligibility or update its rules automatically.

## Browser scope

Browser checks used Codex desktop's in-app browser over local HTTP. Direct local-file operation in Chrome, Edge, Safari and Firefox, mobile use and a full accessibility audit remain unverified. Start with fictional records and test saving and restoring a JSON backup in your browser.

Native print/PDF output remains unverified. The post-fix build loaded with the earlier fictional data and no reported console errors; the post-fix browser import confirmation could not be completed reliably, so the message correction is supported by automated regression tests. Tests do not establish legal accuracy, eligibility or market demand.

## Checkout and delivery

A combined Gumroad seller test purchase succeeded for both products on 2 December 2026. The confirmation explicitly states that no payment was charged. Both buyer content pages show the expected ZIP filenames and sizes. Automated browser downloading timed out, so exact comparison of the buyer-downloaded ZIP files remains unverified. Test transactions are not customer sales or revenue.

Software/download help: sustainabilitypro2026@gmail.com. Use fictional details in support requests. The Gumroad listings include a 14-day money-back guarantee; statutory rights are unaffected. Personal consultancy, immigration advice, guaranteed response times and guaranteed future updates are not included.
