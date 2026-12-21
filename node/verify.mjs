// Verify one email address. Usage: node verify.mjs jane@acme.com (Node 18+)
const API = "https://gateway.autentify.io";
const email = process.argv[2] ?? "jane@acme.com";

const response = await fetch(`${API}/v1/verify`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.AUTENTIFY_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ email }),
});
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const result = await response.json();
console.log(`${result.email}: ${result.state} (${result.reason}), score ${result.score}`);
