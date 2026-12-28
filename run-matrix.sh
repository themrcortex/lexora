set -eu
node serve.mjs &
pid=$!
trap 'kill $pid' EXIT
sleep 1
node matrix.mjs chromium >docs/v31/chromium.log 2>&1 &
first=$!
node matrix.mjs firefox >docs/v31/firefox.log 2>&1 &
second=$!
PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 node matrix.mjs webkit >docs/v31/webkit.log 2>&1 &
third=$!
wait "$first"
wait "$second"
wait "$third"
