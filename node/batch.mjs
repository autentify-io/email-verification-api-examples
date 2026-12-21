// Verify a list in one batch. Usage: node batch.mjs emails.txt (one address per line, Node 18+)
import { readFile } from "node:fs/promises";

const API = "https://gateway.autentify.io";
const headers = {
  Authorization: `Bearer ${process.env.AUTENTIFY_API_KEY}`,
  "Content-Type": "application/json",
};
const get = async (path) => (await fetch(`${API}${path}`, { headers })).json();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const emails = (await readFile(process.argv[2], "utf8")).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const batch = await (await fetch(`${API}/v1/verify/batches`, { method: "POST", headers, body: JSON.stringify({ emails }) })).json();
console.log(`batch ${batch.id} created`);

const done = ["completed", "completed_with_errors", "failed"];
let status;
do {
  await sleep(5000);
  status = await get(`/v1/verify/batches/${batch.id}`);
  console.log(`${status.status} ${status.progress ?? 0}%`);
} while (!done.includes(status.status));

let cursor = 0;
while (cursor !== null && cursor !== undefined) {
  const page = await get(`/v1/verify/batches/${batch.id}/results?cursor=${cursor}&limit=500`);
  for (const row of page.results) {
    if (row.result) console.log(`${row.input}: ${row.result.state} (${row.result.reason})`);
    else if (row.error) console.log(`${row.input}: ${row.error.code}`);
  }
  cursor = page.next_cursor;
}
