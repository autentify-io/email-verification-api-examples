// Sign-up guard: block non-existent and disposable emails, never block on our own failure (Node 18+).
const API = "https://gateway.autentify.io";

export async function checkSignupEmail(email) {
  let result;
  try {
    const response = await fetch(`${API}/v1/verify`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.AUTENTIFY_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`); // includes 429
    result = await response.json();
  } catch (err) {
    console.warn("email check skipped:", err.message);
    return null; // let the sign-up go on
  }
  if (result.state === "undeliverable") return "This email doesn't exist. Please check what you typed.";
  if (result.state === "risky" && result.reason === "disposable_email")
    return "Please use a permanent email. Temporary emails are not accepted.";
  return null;
}

console.log((await checkSignupEmail("jane@acme.com")) ?? "ok");
