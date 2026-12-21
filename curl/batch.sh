#!/usr/bin/env sh
# Batch in three calls: create, follow, get results. Usage: ./batch.sh
API=https://gateway.autentify.io
AUTH="Authorization: Bearer $AUTENTIFY_API_KEY"

# 1. Create
curl -s -X POST $API/v1/verify/batches -H "$AUTH" -H "Content-Type: application/json" \
  -d '{"emails": ["jane@acme.com", "john@gmail.com"]}'
echo
# 2. Follow (replace BATCH_ID with the id above) until status is "completed"
# curl -s $API/v1/verify/batches/BATCH_ID -H "$AUTH"
# 3. Results, 500 per page; repeat with next_cursor until it is null
# curl -s "$API/v1/verify/batches/BATCH_ID/results?cursor=0&limit=500" -H "$AUTH"
