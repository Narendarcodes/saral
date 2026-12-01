// Fails when the committed island build outgrows its budget (spec S02).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const BUDGET = { entryGzipKb: 180, chunks: 10, folderKb: 1536 };
const dir = fileURLToPath(new URL("../../../loan_advisory_portal/loan_advisory_portal/public/js/assistant", import.meta.url));

const files = (root) =>
  readdirSync(root, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(root, e.name)) : [join(root, e.name)]));

const entryGzipKb = gzipSync(readFileSync(join(dir, "assistant.js"))).length / 1024;
const chunks = readdirSync(join(dir, "chunks")).length;
const folderKb = files(dir).reduce((sum, f) => sum + statSync(f).size, 0) / 1024;
const banned = files(dir).filter((f) => /mermaid|katex|cytoscape|diagram/i.test(f));

const problems = [
  entryGzipKb > BUDGET.entryGzipKb && `entry ${entryGzipKb.toFixed(1)} KB gzip > ${BUDGET.entryGzipKb}`,
  chunks > BUDGET.chunks && `${chunks} chunks > ${BUDGET.chunks}`,
  folderKb > BUDGET.folderKb && `folder ${folderKb.toFixed(0)} KB > ${BUDGET.folderKb}`,
  banned.length && `unused libraries shipped: ${banned.join(", ")}`,
].filter(Boolean);

console.log(`entry ${entryGzipKb.toFixed(1)} KB gzip, ${chunks} chunks, folder ${folderKb.toFixed(0)} KB`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
