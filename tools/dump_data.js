/* Loads assets/js/data.js in a sandbox and exposes it as plain JSON.
   Used by the local generators in tools/ — never loaded by the site itself. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

function load() {
  const file = path.join(__dirname, "..", "assets", "js", "data.js");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(file, "utf8"), sandbox, { filename: file });
  const w = sandbox.window;
  return {
    SITE: w.SITE,
    UI: w.UI,
    CHROME: w.CHROME,
    CATEGORY_LABELS: w.CATEGORY_LABELS,
    PROJECTS: w.PROJECTS,
    PUBLICATIONS: w.PUBLICATIONS,
    INSTRUMENT: w.INSTRUMENT,
    RESTRICTED: w.RESTRICTED
  };
}

module.exports = { load };

if (require.main === module) {
  process.stdout.write(JSON.stringify(load()));
}
