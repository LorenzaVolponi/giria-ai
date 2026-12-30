#!/usr/bin/env bash
set -Eeuo pipefail

cd "$(dirname "$0")/.."

PORT="${PORT:-3030}"
HOST="${HOST:-127.0.0.1}"
BASE_URL="${BASE_URL:-http://${HOST}:${PORT}}"
LOG_FILE="${LOG_FILE:-/tmp/giria-production-smoke-${PORT}.log}"

if [[ ! -f .next/standalone/server.js ]]; then
  echo "[production-smoke][ERRO] .next/standalone/server.js não encontrado. Rode npm run build antes do smoke."
  exit 1
fi

if command -v lsof >/dev/null 2>&1 && lsof -iTCP:"${PORT}" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "[production-smoke][ERRO] Porta ${PORT} já está em uso. Defina PORT=<porta-livre>."
  exit 1
fi

echo "[production-smoke] Subindo standalone em ${BASE_URL}..."
PORT="${PORT}" HOSTNAME="0.0.0.0" node .next/standalone/server.js >"${LOG_FILE}" 2>&1 &
APP_PID=$!
cleanup() {
  kill "${APP_PID}" >/dev/null 2>&1 || true
  wait "${APP_PID}" >/dev/null 2>&1 || true
}
trap cleanup EXIT

READY=false
for i in {1..60}; do
  if curl -fsS "${BASE_URL}/api/v1/health" >/dev/null 2>&1; then
    READY=true
    break
  fi
  if ! kill -0 "${APP_PID}" >/dev/null 2>&1; then
    echo "[production-smoke][ERRO] Servidor encerrou antes do healthcheck. Log:"
    tail -n 120 "${LOG_FILE}" || true
    exit 1
  fi
  if (( i == 1 || i % 10 == 0 )); then
    echo "[production-smoke] Aguardando app iniciar (${i}/60)..."
  fi
  sleep 1
done

if [[ "${READY}" != "true" ]]; then
  echo "[production-smoke][ERRO] App não respondeu healthcheck em 60s. Log:"
  tail -n 120 "${LOG_FILE}" || true
  exit 1
fi

curl -fsS "${BASE_URL}/" >/dev/null
echo "[production-smoke] Home OK"

# Verify the generated social image, including the response body: an HTTP 200
# alone can mask a stream failure in ImageResponse.
node - "${BASE_URL}" <<'NODE'
const base = process.argv[2];
(async () => {
  for (const term of ["paraense", "farmar aura"]) {
    const response = await fetch(`${base}/o-que-significa/${encodeURIComponent(term)}/opengraph-image`, { signal: AbortSignal.timeout(30000) });
    if (!response.ok || !response.headers.get("content-type")?.includes("image/png")) {
      throw new Error(`Invalid social image for ${term}: HTTP ${response.status}`);
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
    const end = Buffer.from([0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]);
    if (bytes.length < 45 || !bytes.subarray(0, 8).equals(signature) || !bytes.subarray(-12).equals(end)) {
      throw new Error(`Incomplete PNG social image for ${term}`);
    }
    console.log(`[production-smoke] OpenGraph PNG OK: ${term}`);
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
NODE

bash scripts/api-contract-check.sh "${BASE_URL}"

if [[ -n "${ADMIN_API_TOKEN:-}" ]]; then
  curl -fsS "${BASE_URL}/api/v1/metrics" -H "x-admin-token: ${ADMIN_API_TOKEN}" >/dev/null
  echo "[production-smoke] Metrics autenticado OK"
else
  METRICS_STATUS=$(curl -sS -o /dev/null -w '%{http_code}' "${BASE_URL}/api/v1/metrics")
  if [[ "${METRICS_STATUS}" != "401" && "${METRICS_STATUS}" != "503" ]]; then
    echo "[production-smoke][ERRO] /api/v1/metrics sem token retornou ${METRICS_STATUS}; esperado 401 ou 503."
    exit 1
  fi
  echo "[production-smoke] Metrics protegido OK (${METRICS_STATUS} sem token)"
fi

if [[ -n "${ADMIN_API_TOKEN:-}" ]]; then
  curl -fsS "${BASE_URL}/api/v1/visits" -H "x-admin-token: ${ADMIN_API_TOKEN}" >/dev/null
  echo "[production-smoke] Visits autenticado OK"
else
  VISITS_STATUS=$(curl -sS -o /dev/null -w '%{http_code}' "${BASE_URL}/api/v1/visits")
  if [[ "${VISITS_STATUS}" != "401" && "${VISITS_STATUS}" != "503" ]]; then
    echo "[production-smoke][ERRO] /api/v1/visits sem token retornou ${VISITS_STATUS}; esperado 401 ou 503."
    exit 1
  fi
  echo "[production-smoke] Visits protegido OK (${VISITS_STATUS} sem token)"
fi

echo "[production-smoke] Smoke de produção concluído ✅"
