#!/usr/bin/env node
/* Builds the per-page data shard for the deep project pages.
   A project page draws one plate, speaks one language and offers the same
   command palette — it needs the interface strings, the drawing vocabulary and
   its own record, not the whole corpus. The shard is inlined into the page, so
   it costs no extra request and gzips against the markup around it.
   Zero dependencies. Run from the repository root:  node tools/build_data.js  */

const { load } = require("./dump_data.js");

/* Interface vocabulary: every key app.js reads without a host element. */
const SHARD_KEYS = ["SITE", "CATEGORY_LABELS", "UI", "CHROME", "INSTRUMENT"];

/* What the archive still needs to know about the other fifteen projects: the
   palette command — label, field, and the text it is searchable by — and the
   record's position in the corpus, which the plate label prints as "Fig. NN".
   The searchable copy is sliced to one locale: a deep page speaks one language,
   and the palette reads the other records through pick() at that locale only. */
const STUB_PLAIN = ["id", "category", "lang", "year"];
const STUB_LOCALISED = ["title", "blurb", "tags"];

const pick = (value, locale) =>
  value && typeof value === "object" && !Array.isArray(value)
    ? value[locale] != null
      ? value[locale]
      : value.en
    : value;

function shardFor(data, project, locale) {
  const stub = (p) => {
    const out = Object.fromEntries(STUB_PLAIN.map((field) => [field, p[field]]));
    STUB_LOCALISED.forEach((field) => {
      if (p[field] == null) return;
      out[field] = { [locale]: pick(p[field], locale) };
    });
    return out;
  };
  const projectIndex = data.PROJECTS.indexOf(project);
  const shard = {};
  SHARD_KEYS.forEach((key) => {
    shard[key] = data[key];
  });
  /* The full record keeps its place in the array, so both its index and its
     seeded plate stay identical to the archive's. */
  shard.PROJECTS = data.PROJECTS.map((p, i) =>
    i === projectIndex ? project : stub(p)
  );
  /* Sections a project page does not have. Empty rather than absent: every
     reader of these globals already treats an empty value as "nothing to
     draw", and a missing key would be a different failure mode. */
  shard.PUBLICATIONS = [];
  shard.RESTRICTED = {};
  shard.RESEARCH = [];
  shard.TOOLBOX = [];
  shard.FOCUS = [];
  return shard;
}

/* A literal "</script>" inside a string would close the inline block early. */
const literal = (value) => JSON.stringify(value).replace(/</g, "\\u003c");

function scriptTag(shard) {
  const body = Object.keys(shard)
    .map((key) => `window.${key}=${literal(shard[key])};`)
    .join("\n");
  return `<script>\n${body}\n</script>`;
}

if (require.main === module) {
  const data = load();
  const shard = shardFor(data, data.PROJECTS[0], "en");
  const report = {
    projects: data.PROJECTS.length,
    rawBytes: scriptTag(shard).length,
    bytes: Object.fromEntries(
      Object.keys(shard).map((key) => [key, literal(shard[key]).length])
    )
  };
  process.stdout.write(JSON.stringify(report, null, 1) + "\n");
}

module.exports = { shardFor, scriptTag };
