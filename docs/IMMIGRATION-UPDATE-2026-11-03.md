# Earned Settlement source review and release record

Reviewed 3 November 2026 against the Home Office response published 2 November 2026. The owner authorised committing and publishing only the immigration update on 3 November 2026. Payment activation, wider access and alteration of saved records are outside that authorisation.

## Evidence and decisions

| Source | Relevant finding | Treatment in the app |
| --- | --- | --- |
| [Earned Settlement outcome](https://www.gov.uk/government/consultations/earned-settlement), updated 2 November 2026 | The response sets the policy framework; detailed rules and operational arrangements are to follow. Further technical guidance and an impact assessment are promised before implementation. | Label announced policy separately from current rules. No verified general commencement date is encoded. |
| [Government response CP 1707](https://assets.publishing.service.gov.uk/media/6ae90b0e5b14ba0182a272a4/A_Fairer_Pathway_to_Settlement_-_Government_response_to_the_consultation.pdf), printed pp. 18–21 | Long Residence will close under the replacement framework. Temporary-route time, including Student/Graduate, will not qualify under that framework. | Prominent warning at entry and in the workspace, catalogue context, expandable guidance and offline builds. Preserve all permission history and stable route IDs. Do not declare the route already closed. |
| Same response, printed pp. 21–23 and Chapters 5–8 | Separate schemes, family provisions, protection arrangements and targeted transitional cohorts have differing treatment. There is no general exemption for everyone already resident. | Signpost exact-route/cohort review. Do not add a universal ten-year calculator, assume family members have identical requirements, or promise grandfathering. |
| [Home Secretary statement](https://www.gov.uk/government/speeches/home-secretary-earned-settlement-statement), 2 November 2026 | The policy includes different periods and contribution requirements. The speech uses rounded earnings figures. | Broad policy explanation only. No salary-based eligibility or application-date calculation from a press summary. |
| [Appendix Long Residence](https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-long-residence), LR 11–14, checked 3 November 2026 | The published route still provides for ten years of qualifying lawful residence, subject to other conditions. LR 11 lists excluded categories/periods and a current-route requirement. | Retain the route as “current rules”, not an assurance of its availability at a future anniversary. Student/Graduate guidance remains conditional; Short-term Student (English language) is distinct. |
| Same appendix, LR 13.1 | B1 speaking/listening before 26 March 2027 and B2 on/after that application date, unless exempt. | Explain this dated rule separately from the newly announced replacement. No automatic English assessment. |
| [Appendix Continuous Residence](https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-continuous-residence), CR 3.1–3.4, checked 3 November 2026 | Existing 180-day rolling rule, Long Residence pre-11-April-2024 548/184-day provisions and exceptions remain in the published text. | Keep existing arithmetic and boundary tests. Label it current Long Residence absence indicators only; exceptions and lawful qualification remain unassessed. |
| [Statements of changes](https://www.gov.uk/government/collections/immigration-rules-statement-of-changes), checked 3 November 2026 | No implementing closure date for the new Long Residence replacement was established in this review. | Explicit unknown, not a claim that the policy cannot commence or that an October 2027 application is protected. Recheck before release and before giving any date-specific guidance. |

The user's MSN article could not be opened through the research tool. It is not used as the legal authority. The Home Office response, statement and published Rules provide the source basis. The November 2025 consultation is historical proposal material, even where its web page carries a later update date; CP 1707 is the November 2026 response used here.

## Scope of this change

- One shared dated policy module supplies the existing hosted page and workspace, expandable guidance, local preview and offline edition. Broader unpublished local layout, pricing, guide, checklist and report/CSV work is excluded from this release.
- The Long Residence and Student/Graduate catalogue descriptions were checked against the cited current Rules and policy response. Other entries retain 19 October 2026 as their earlier source-check date. A current policy note is not represented as a full revalidation of each route.
- The 33 route IDs, workspace format, travel arithmetic, permission records, draft recovery, authentication and billing logic are unchanged by this update. Existing JSON backups remain data-only and importable; they do not freeze the rules applicable to a future application.
- No future-earned-settlement eligibility engine, salary or contribution adjudication, automatic migration of records, or suggested personal qualifying date is introduced.
- Existing unrelated local website work is preserved. This release is assembled from main with only the immigration changes; the remaining working-tree changes are not published.

## Release and review boundary

Min Gao remains the operator and release decision owner. A regulated immigration reviewer has not been appointed. The pending review is limited to the content and source interpretation above; this is not comprehensive legal sign-off for all catalogue routes.

The official response and current Rules were rechecked on 3 November 2026 before this release. Further implementing rules, commencement dates, transition provisions or corrections require a new review. The owner-only preview, disabled live/test payments, unchanged forwarding and pending business address remain the operating constraints.

The original preparation evidence is held in `work/immigration-update-2026-11-03/` and the isolated release evidence in `work/immigration-release-2026-11-03/`, in the parent project workspace. Test and deployment outcomes are recorded there after execution.
