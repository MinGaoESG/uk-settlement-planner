import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp } from "../src/server.js";
import { catalogue } from "../src/catalogue.js";
import { emptyWorkspace, validateWorkspace, analyse } from "../src/domain.js";
import { immigrationPolicy, routePolicyNote } from "../public/immigration-policy.js";

test("hosted entry and workspace contain dated policy context without requiring JavaScript", async (t) => {
  let providerCalls = 0;
  const server = createApp({
    SUPABASE_URL: "https://preview.example.test",
    SUPABASE_PUBLISHABLE_KEY: "sb_publishable_fictional",
    SUPABASE_SECRET_KEY: "sb_secret_fictional",
    PRIVATE_PREVIEW_ENABLED: "true",
    PREVIEW_ALLOWED_EMAILS: "owner@example.test",
    COMMERCE_ENABLED: "false",
    STRIPE_SANDBOX_CHECKOUT: "false",
  }, () => { providerCalls++; throw Error("No provider call permitted"); });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const url = "http://127.0.0.1:" + server.address().port;
  for (const path of ["/"]) {
    const response = await fetch(url + path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /3 NOVEMBER 2026/);
    assert.match(html, /implementation rules awaited/);
    assert.match(html, /no closure date or general protection/);
    assert.doesNotMatch(html, /<!-- immigration-policy:/);
    assert.ok(html.includes(immigrationPolicy.longResidence));
    if (path === "/") {
      const workspace = html.slice(html.indexOf('<section id="workspace">'));
      assert.match(workspace, /Current Long Residence absence indicators only/);
    }
    if (path === "/") {
      assert.match(html, /26 March 2027/);
      assert.match(html, /B1 speaking\/listening/);
      assert.match(html, /B2 from that date, unless an exemption/);
    }
  }
  const module = await fetch(url + "/immigration-policy.js");
  assert.equal(module.status, 200);
  assert.match(module.headers.get("content-type"), /text\/javascript/);
  const config = await (await fetch(url + "/api/config")).json();
  assert.equal(config.commerce, false);
  assert.equal(config.sandboxCheckout, false);
  assert.equal(config.authReady, true);
  assert.equal(config.privatePreview, true);
  assert.equal(providerCalls, 0);
});

test("policy labels preserve all route IDs, backup compatibility and current absence arithmetic", () => {
  const workspace = emptyWorkspace();
  workspace.trips.push({ departure: "2026-09-01", arrival: "2026-09-08", evidence: "FICTIONAL original reference", status: "Reviewed", reviewer: "Original reviewer" });
  workspace.permissions.push({ route: "Student", start: "2020-09-01", end: "2023-08-31", status: "User-reported", evidence: "FICTIONAL grant reference" });
  const before = structuredClone(workspace);
  for (const route of catalogue) {
    const data = { ...workspace, route: route.id };
    assert.deepEqual(validateWorkspace(JSON.parse(JSON.stringify(data))), data);
    assert.ok(routePolicyNote(route.id).length > 0);
  }
  assert.deepEqual(workspace, before);
  assert.equal(catalogue.length, 33);
  assert.equal(immigrationPolicy.commencement, null);
  assert.match(routePolicyNote("long-residence"), /Do not assume a future ten-year anniversary/);
  assert.match(routePolicyNote("eu"), /outside the Earned Settlement reforms/);
  assert.equal(catalogue.find(r => r.id === "skilled-worker").reviewed, "2026-10-19");
  const result = analyse(workspace.trips, { start: "2026-09-01", end: "2026-09-08", allTripsReported: true, reconciled: true });
  assert.equal(result.wholeDays, 6);
  assert.equal(result.maxRolling, 6);
  assert.deepEqual(result.issues, []);
});
