#!/usr/bin/env sh
# Verify one email address. Usage: ./verify.sh jane@acme.com
curl -s -X POST https://gateway.autentify.io/v1/verify \
  -H "Authorization: Bearer $AUTENTIFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"${1:-jane@acme.com}\"}"
echo
