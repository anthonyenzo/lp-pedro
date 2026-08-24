import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../out-hostinger/", import.meta.url);

test("gera uma página estática pronta para /lipedema", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<title>Lipedema na Musculação \| Pedro Franafon<\/title>/i);
  assert.match(html, /href=["']\/lipedema\/_next\/static\/css\//i);
  assert.match(html, /src=["']\/lipedema\/pedro-franafon\.png["']/i);
  assert.match(html, /https:\/\/franafonpersonal\.com\.br\/lipedema\/og\.png/i);
  assert.doesNotMatch(html, /<script\b/i);
  assert.doesNotMatch(html, /\b(?:href|src)=["']\/(?!lipedema(?:\/|["']))/i);

  await Promise.all([
    access(new URL("pedro-franafon.png", outputRoot)),
    access(new URL("ebook-capa.png", outputRoot)),
    access(new URL("og.png", outputRoot)),
  ]);
});
