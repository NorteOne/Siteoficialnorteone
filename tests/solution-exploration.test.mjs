import { test } from "node:test";
import assert from "node:assert/strict";
import { fronts, transformationScenarios } from "../app/solucoes/solution-content.ts";
import { toSolutionEvent } from "../lib/commercial-measurement.ts";
import { getWhatsAppLink, siteConfig } from "../lib/site-config.ts";

test("seven fronts have distinct, editable official WhatsApp links without tracking in text", () => {
  assert.equal(fronts.length, 7);
  assert.equal(new Set(fronts.map(x => x.id)).size, 7);
  assert.equal(new Set(fronts.map(x => x.message)).size, 7);
  assert.deepEqual(fronts.flatMap(x => x.detail ? [x.detail] : []).sort(), ["/solucoes/automacao-de-processos", "/solucoes/integracoes", "/solucoes/solucoes-sob-medida"]);
  for (const entry of fronts) {
    const link = new URL(getWhatsAppLink(entry.message));
    assert.equal(link.origin, "https://wa.me");
    assert.equal(link.pathname, "/" + siteConfig.contact.whatsappNumber);
    assert.deepEqual([...link.searchParams.keys()], ["text"]);
    assert.equal(link.searchParams.get("text"), entry.message);
    assert.ok(!entry.message.includes("utm_"));
  }
});

test("scoped QA differentiates exploration, scenario, resource and intent to contact", () => {
  for (const { id } of fronts) {
    assert.deepEqual(toSolutionEvent("/solucoes", "front", id), { event:"solution_front_expand", page:"/solucoes", solution_id:id });
    assert.deepEqual(toSolutionEvent("/solucoes", "contact", id, "main"), { event:"whatsapp_click", page:"/solucoes", placement:"main", solution_id:id });
  }
  for (const { id } of transformationScenarios) {
    assert.deepEqual(toSolutionEvent("/solucoes", "scenario", id), {event:"solution_scenario_expand",page:"/solucoes",scenario_id:id});
  }
  assert.equal(toSolutionEvent("/solucoes", "link", "calculator").event, "solution_resource_click");
  for (const params of [["/contato","contact","general","hero"],["/solucoes","scenario","someone@example.invalid"],["/solucoes","contact","foo","main"],["/solucoes","contact","ia","footer"],["/solucoes/integracoes","front","integration"]]) {
    assert.equal(toSolutionEvent(...params), undefined);
  }
});
