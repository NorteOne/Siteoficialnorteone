import { test } from "node:test";
import assert from "node:assert/strict";
import { contactChallenges, contactClickEvent, contactGeneralMessage, contactWhatsAppMessage, readContactInstagram } from "../app/contato/contact-content.ts";
import { getWhatsAppLink, siteConfig } from "../lib/site-config.ts";

const bio = "utm_source=instagram&utm_medium=organic_social&utm_campaign=bio";
const legacy = "utm_source=instagram&utm_medium=social&utm_campaign=sempre_ativo&utm_content=bio_institucional";

test("all nine unique editorial options use the centralized WhatsApp and a natural, encoded message", () => {
  assert.equal(contactChallenges.length, 9);
  assert.equal(new Set(contactChallenges.map(({id}) => id)).size, 9);
  assert.equal(new Set(contactChallenges.map(({message}) => message)).size, 9);
  for (const { id, label, message } of contactChallenges) {
    assert.ok(label.endsWith("."));
    for (const [search, origin] of [[bio, true], ["", false]]) {
      const link = getWhatsAppLink(contactWhatsAppMessage(message, !!readContactInstagram(search)));
      const url = new URL(link);
      assert.equal(url.origin, "https://wa.me");
      assert.equal(url.pathname, "/" + siteConfig.contact.whatsappNumber);
      assert.deepEqual([...url.searchParams.keys()], ["text"]);
      assert.equal(url.searchParams.get("text"), origin ? `Olá, conheci a Norte One pelo Instagram e ${message}` : `Olá, ${message}`);
      assert.ok(link.includes("%C3%A1"));
      assert.deepEqual(contactClickEvent("contact-challenge", id, search), {
        event: "whatsapp_click", page: "/contato", placement: "contact-challenge", challenge_id: id,
        ...(origin ? { source: "instagram", campaign: "bio" } : {}),
      });
    }
  }
});

test("only complete approved Instagram campaigns influence the wording", () => {
  assert.deepEqual(readContactInstagram(bio), { source: "instagram", campaign: "bio" });
  assert.deepEqual(readContactInstagram(legacy), { source: "instagram", campaign: "sempre_ativo" });
  for (const value of ["utm_source=instagram", bio + "&utm_source=instagram", bio + "&utm_content=unknown",
    bio.replace("organic_social","offline"), bio.replace("bio","me%40example.invalid"), bio + "&x=" + "z".repeat(2100)]) {
    assert.equal(readContactInstagram(value), undefined);
    assert.ok(!contactWhatsAppMessage(contactGeneralMessage, !!readContactInstagram(value)).includes("Instagram"));
  }
});

test("event details have a closed vocabulary and distinguish direct and closing CTAs", () => {
  for (const p of ["contact-hero", "contact-closing"]) {
    assert.deepEqual(contactClickEvent(p, undefined, bio + "&email=me%40example.invalid"), {
      event: "whatsapp_click", page: "/contato", placement: p, source: "instagram", campaign: "bio",
    });
  }
  assert.equal(contactClickEvent("contact-challenge", "me@example.invalid", bio), undefined);
  assert.equal(contactClickEvent("contact-hero", "owner_dependency", bio), undefined);
  assert.equal(contactClickEvent("fake-placement", undefined, bio), undefined);
});

test("progressive selector preserves the nine historical IDs and provides actionable guidance", () => {
  assert.deepEqual(contactChallenges.map(({ id }) => id), [
    "owner_dependency", "rework_productivity", "customer_service", "scheduling",
    "systems_integration", "business_intelligence", "customer_relationship",
    "custom_software", "initial_assessment",
  ]);
  for (const { label, competence, guidance, cta, message } of contactChallenges) {
    assert.ok(label.length <= 90);
    assert.ok(competence && guidance.length > 65 && guidance.length < 300);
    assert.match(cta, /^Quero /);
    assert.ok(message.length < 160);
  }
});
