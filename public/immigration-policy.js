// Dated source review, not an eligibility engine. See docs/IMMIGRATION-UPDATE-2026-11-03.md.
export const immigrationPolicy = Object.freeze({
  reviewed: "2026-11-03",
  reviewLabel: "3 November 2026",
  announced: "2026-11-02",
  status: "Announced policy — implementation rules awaited",
  // Do not infer commencement from a press release, a review date or a target application date.
  commencement: null,
  outcome: "https://www.gov.uk/government/consultations/earned-settlement",
  response: "https://assets.publishing.service.gov.uk/media/6ae90b0e5b14ba0182a272a4/A_Fairer_Pathway_to_Settlement_-_Government_response_to_the_consultation.pdf",
  statement: "https://www.gov.uk/government/speeches/home-secretary-earned-settlement-statement",
  longResidence: "https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-long-residence",
  continuousResidence: "https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-continuous-residence",
  changes: "https://www.gov.uk/government/collections/immigration-rules-statement-of-changes",
  adviser: "https://www.gov.uk/find-an-immigration-adviser",
  summary: "The 2 November 2026 Earned Settlement announcement plans to close the separate Long Residence route and exclude Student/Graduate time under the replacement framework. The published Long Residence rules still provide a 10-year route as checked on 3 November 2026. Detailed implementation rules are awaited; no closure date or general protection for existing Long Residence applicants has been verified.",
  calculationScope: "Current Long Residence absence indicators only. They do not assess Earned Settlement, qualifying permission, exceptions or a future application date.",
});

export function routePolicyNote(routeId) {
  if (routeId === "long-residence" || routeId === "student-graduate")
    return "Long Residence closure and exclusion of Student/Graduate time are announced for the replacement framework. Do not assume a future ten-year anniversary secures settlement. Preserve your full permission history and check the implementation and transition rules.";
  if (routeId === "eu" || routeId === "turkish" || routeId === "investor")
    return "The response places this scheme outside the Earned Settlement reforms. Its own eligibility, deadlines and route requirements still need checking.";
  if (["bno", "arap", "forces", "veterans", "bereaved", "abuse"].includes(routeId))
    return "The response retains separate arrangements for this group. That is not an exemption from every settlement requirement; check the exact route, safeguards and implementation rules.";
  return "Earned Settlement may change the qualifying period and requirements. Targeted transitional arrangements are not a general exemption for everyone already in the UK. Check your exact route and cohort; this app does not calculate the new framework.";
}

// Only reviewed, developer-controlled content is interpolated here; no workspace fields.
export function policyNoticeHTML(kind = "summary") {
  const p = immigrationPolicy;
  return `<aside class="policy-update" aria-label="Immigration policy update">
    <p class="eyebrow">POLICY UPDATE · CHECKED ${p.reviewLabel.toUpperCase()}</p>
    <p><strong>${p.status}</strong></p>
    <p>${p.summary}</p>
    ${kind === "workspace" ? `<p>${p.calculationScope} Keep all records, including time on temporary routes.</p>` : ""}
    <p><a href="${p.outcome}">Read the Home Office response</a> · <a href="${p.longResidence}">Check current Long Residence rules</a> · <a href="${p.adviser}">Find an immigration adviser</a></p>
    ${kind === "full" ? policyDetailsHTML() : ""}
  </aside>`;
}

export function policyDetailsHTML() {
  const p = immigrationPolicy;
  return `<h2>What changes, and what still needs checking?</h2>
    <dl class="policy-details">
      <dt>Current published rules</dt><dd>Long Residence still requires ten years of qualifying lawful residence and the other route conditions. Qualifying Student and Graduate permission can currently count; Short-term Student (English language) permission is excluded. The existing absence indicators remain tied to Appendix Continuous Residence.</dd>
      <dt>A dated change already in the Rules</dt><dd>LR 13.1 specifies B1 speaking/listening for applications before 26 March 2027 and B2 from that date, unless an exemption applies. This is separate from the announced closure. The app does not assess English evidence or exemptions.</dd>
      <dt>The announced replacement</dt><dd>A ten-year standard pathway, with conditional three- and five-year pathways, longer pathways and separate arrangements for specified groups. Character, integration, contribution and qualifying residence matter. A ten-year total alone would not be enough.</dd>
      <dt>Existing residents and families</dt><dd>The response includes targeted protection for certain pre-May-2025 care, health and education cohorts, family provisions and safeguards. These are not blanket protection for existing migrants. Check the exact cohort and eventual rules; this guide cannot establish entitlement.</dd>
      <dt>Protection and separate schemes</dt><dd>Protection pathways depend on the exact category and circumstances. BN(O), armed forces, some vulnerable groups and certain legacy schemes have separate treatment; the EU Settlement Scheme remains separate. Do not apply a general ten-year assumption to every route.</dd>
      <dt>What we have not verified</dt><dd>No general commencement or Long Residence closure date was established in the sources checked. Detailed rules, technical guidance and transition provisions must be checked before relying on a future application plan.</dd>
    </dl>
    <h3>Keep records that remain useful</h3>
    <ul><li>Keep every permission type and exact grant/start/end date, including Student and Graduate periods. Do not delete past records because the policy may change.</li>
    <li>Use existing review notes to list questions about route changes, gaps and transitional protection, with a source link and review date.</li>
    <li>If relevant, keep references to employment, contribution and English-language evidence privately. Do not put National Insurance numbers, financial account details or sensitive narratives in this app.</li>
    <li>Check current rules before applying or changing route. A future anniversary, including one in 2027, is not a guaranteed application date.</li></ul>
    <p>Sources: <a href="${p.response}">Full government response (PDF, Chapters 1–8)</a> · <a href="${p.statement}">2 November statement</a> · <a href="${p.continuousResidence}">Appendix Continuous Residence</a> · <a href="${p.changes}">Statements of changes</a>.</p>
    <p class="small">This review covers the announcement and the cited Long Residence/continuous-residence provisions. Other catalogue entries retain their own earlier review dates. It is not a complete legal review of every route. This copy does not update automatically.</p>`;
}

export function renderPolicyNotices(html) {
  return html.replace(/<!-- immigration-policy:(summary|workspace|full) -->/g,
    (_, kind) => policyNoticeHTML(kind));
}
