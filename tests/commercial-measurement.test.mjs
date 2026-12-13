import test from "node:test";
import assert from "node:assert/strict";
import {
  readAttribution, commercialCampaigns, toCommercialEvent, isLocalPreview,
} from "../lib/commercial-measurement.ts";

const base = "utm_source=instagram&utm_medium=social&utm_campaign=sempre_ativo&utm_content=bio_institucional";
const extras = "alice%40example.test&fbclid=12345";
test("every registered campaign reconstructs the explicit vocabulary", () => {
  for (const { source, medium, campaign, content } of commercialCampaigns) {
    const expected = { utm_source: source, utm_medium: medium, utm_campaign: campaign, utm_content: content };
    assert.deepEqual(readAttribution(new URLSearchParams(expected).toString()), expected);
  }
});
test("incomplete, mixed campaigns and duplicate core keys are rejected", () => {
  for (const query of ["", "utm_source=instagram", base.replace("social", "offline"), base + "&utm_source=instagram",
    base.replace("bio_institucional", "qr_visita"), base.replace("instagram", "Instagram")]) {
    assert.equal(readAttribution(query), undefined);
  }
});
test("unknown options, encoding and oversize query cannot introduce free text", () => {
  assert.deepEqual(readAttribution(base + "&utm_term=" + extras), readAttribution(base));
  assert.deepEqual(readAttribution(base + "&utm_term=retrabalho"), { ...readAttribution(base), utm_term: "retrabalho" });
  assert.deepEqual(readAttribution(base + "&utm_term=retrabalho&utm_term=margem"), readAttribution(base));
  assert.equal(readAttribution(base.replace("instagram", "x".repeat(33))), undefined);
  assert.equal(readAttribution(base.replace("instagram", "%FF%0A")), undefined);
  assert.equal(readAttribution(base + "&x=" + "a".repeat(2080)), undefined);
});
test("event payload is restricted to safe metadata, with no URL passthrough", () => {
  assert.deepEqual(toCommercialEvent("email_click", "/contato", base + "&email=" + extras, "footer"),
    { event: "email_click", page: "/contato", placement: "footer", ...readAttribution(base) });
  assert.deepEqual(toCommercialEvent("page_view", "/unknown/private-value", ""),
    { event: "page_view", page: "other" });
  assert.equal(toCommercialEvent("constructor", "/", ""), undefined);
  assert.equal(toCommercialEvent("whatsapp_click", "/", "", "alice@example.test"), undefined);
  assert.equal(toCommercialEvent("contact_form_accepted", "/contato", "", { email: "alice@example.test" }), undefined);
  assert.equal(toCommercialEvent("calculator_result_view", "/na-pratica", "", 990), undefined);
  assert.deepEqual(toCommercialEvent("contact_form_error", "/contato", "", "unconfirmed"),
    { event: "contact_form_error", page: "/contato", reason: "unconfirmed" });
});
test("only exact loopback hosts can observe the QA signal", () => {
  for (const host of ["127.0.0.1","localhost","[::1]"]) assert.equal(isLocalPreview(host), true);
  for (const host of ["www.norteone.com.br","localhost.example.com","192.168.1.77","127.0.0.1:3415",""]) assert.equal(isLocalPreview(host), false);
});
