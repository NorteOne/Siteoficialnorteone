import { test } from "node:test";
import assert from "node:assert/strict";
import {
  contactIntents, contactClickEvent, contactGeneralMessage, contactWhatsAppMessage, readContactInstagram,
  contactIntentExpandEvent,
} from "../app/contato/contact-content.ts";
import { getWhatsAppLink, siteConfig } from "../lib/site-config.ts";

const bio = "utm_source=instagram&utm_medium=organic_social&utm_campaign=bio";
const legacy = "utm_source=instagram&utm_medium=social&utm_campaign=sempre_ativo&utm_content=bio_institucional";

test("three distinct optional entry points, without a diagnostic gate", () => {
  assert.deepEqual(contactIntents.map(({ id }) => id), ["solve_problem", "evolve_operation", "build_something_new"]);
  assert.deepEqual(contactIntents.map(({ title }) => title), ["Resolver um problema", "Evoluir uma operação", "Construir algo novo"]);
  assert.equal(new Set(contactIntents.map(({ cta }) => cta)).size, 3);
  assert.equal(new Set(contactIntents.map(({ message }) => message)).size, 3);
});

test("all messages are editable native WhatsApp links to the configured recipient", () => {
  for (const message of [contactGeneralMessage, ...contactIntents.map((intent) => intent.message)]) {
    const url = new URL(getWhatsAppLink(contactWhatsAppMessage(message)));
    assert.equal(url.origin, "https://wa.me");
    assert.equal(url.pathname, "/" + siteConfig.contact.whatsappNumber);
    assert.deepEqual([...url.searchParams.keys()], ["text"]);
    assert.equal(url.searchParams.get("text"), `Olá! ${message}`);
    assert.ok(getWhatsAppLink(contactWhatsAppMessage(message)).includes("%C3%A1"));
    assert.ok(!url.searchParams.get("text").includes("utm_"));
  }
});

test("only approved attribution values enter events, never raw query or form details", () => {
  assert.deepEqual(readContactInstagram(bio), { source: "instagram", campaign: "bio" });
  assert.deepEqual(readContactInstagram(legacy), { source: "instagram", campaign: "sempre_ativo" });
  for (const value of ["utm_source=instagram", bio + "&utm_source=instagram", bio + "&utm_content=unknown",
    bio.replace("organic_social","offline"), bio.replace("bio","me%40example.invalid"), bio + "&x=" + "z".repeat(2100)]) {
    assert.equal(readContactInstagram(value), undefined);
  }
  for (const { id } of contactIntents) {
    assert.deepEqual(contactClickEvent("contact-intent", id, bio + "&email=me%40example.invalid"), {
      event: "whatsapp_click", page: "/contato", placement: "contact-intent", intent_id: id,
      source: "instagram", campaign: "bio",
    });
  }
  for (const id of ["contact-hero", "contact-closing"]) {
    assert.deepEqual(contactClickEvent(id, undefined, ""), {
      event: "whatsapp_click", page: "/contato", placement: id,
    });
  }
  assert.equal(contactClickEvent("contact-intent", "me@example.invalid", bio), undefined);
  assert.equal(contactClickEvent("contact-hero", "solve_problem", bio), undefined);
  assert.equal(contactClickEvent("contact-challenge", "owner_dependency", bio), undefined);
});

test("disclosure expansion is a distinct signal accepting only known intentions", () => {
  for (const { id } of contactIntents) {
    assert.deepEqual(contactIntentExpandEvent(id, bio + "&email=qa%40example.invalid"), {
      event: "contact_intent_expand", page: "/contato", intent_id: id,
      source: "instagram", campaign: "bio",
    });
  }
  assert.equal(contactIntentExpandEvent("qa@example.invalid", bio), undefined);
});
