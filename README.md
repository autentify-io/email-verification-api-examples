# Email verification API examples

Ready-to-run examples for the [Autentify](https://autentify.io/?utm_source=github&utm_medium=examples) email verification API in **Python, Node.js, PHP and cURL**.

- Verify a single address (`POST /v1/verify`)
- Verify a list in a batch and page through the results (`POST /v1/verify/batches`)
- Check your credit balance (`GET /v1/account/balance`)
- A sign-up form pattern that blocks non-existent and disposable emails and never blocks a user because of a network error

Full reference: [autentify.io/docs](https://autentify.io/docs/?utm_source=github&utm_medium=examples).

## Get a key

1. Create a free account at [autentify.io](https://autentify.io/?utm_source=github&utm_medium=examples) (new accounts get free credits).
2. Create an API key in the portal. It is shown once.
3. Export it:

```bash
export AUTENTIFY_API_KEY="your-key"
```

Never commit the key. Every example reads it from the environment.

## Quick start

```bash
curl -X POST https://gateway.autentify.io/v1/verify \
  -H "Authorization: Bearer $AUTENTIFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"email": "jane@acme.com"}'
```

```json
{
  "id": "vr_5f2c9a81d04e7b36a1c8e2f4",
  "email": "jane@acme.com",
  "domain": "acme.com",
  "state": "deliverable",
  "score": 95,
  "reason": "accepted_email",
  "mail_provider": "google",
  "attributes": { "free": false, "role": false, "disposable": false, "accept_all": false }
}
```

## What each state means

| state | Meaning | What to do | Charged |
|---|---|---|---|
| `deliverable` | The mailbox exists and accepts mail. | Send. | Yes |
| `undeliverable` | The mailbox or domain doesn't exist, or the domain doesn't receive email. | Remove it. | Yes |
| `risky` | The domain accepts any address (catch-all), or the email is disposable. | Send with care, or reject at sign-up. | Yes |
| `unknown` | No conclusion right now. | Try again later. | No |

`reason`, when present, tells you why, for example `accepted_email`, `mailbox_not_found`, `domain_not_found`, `no_mx`, `accept_all`, `disposable_email`, `mailbox_unconfirmable` or `timeout`. New reasons may appear, so handle an unknown one without breaking.

## Examples

| | Single | Batch | Sign-up guard |
|---|---|---|---|
| Python | [python/verify.py](python/verify.py) | [python/batch.py](python/batch.py) | [python/signup_guard.py](python/signup_guard.py) |
| Node.js (18+) | [node/verify.mjs](node/verify.mjs) | [node/batch.mjs](node/batch.mjs) | [node/signup-guard.mjs](node/signup-guard.mjs) |
| PHP (8+) | [php/verify.php](php/verify.php) | | |
| cURL | [curl/verify.sh](curl/verify.sh) | [curl/batch.sh](curl/batch.sh) | |

## Postman

Import [the collection](postman/autentify-email-verification.postman_collection.json) into Postman (Import > File), paste your key into the `apiKey` variable and send. It covers the single check, the three batch steps and the balance.

## Related guides

- [550 5.1.1 user unknown: what it means and how to fix it](https://autentify.io/blog/550-5-1-1-user-unknown/?utm_source=github&utm_medium=examples)
- [550 5.7.1: why the message was rejected](https://autentify.io/blog/550-5-7-1-error/?utm_source=github&utm_medium=examples)
- [Free email verifier](https://autentify.io/email-verifier/?utm_source=github&utm_medium=examples)

## Support

Questions or a bug in an example: open an issue or write to support@autentify.io.

MIT License.
