// Predeploy check: the Worker's /api/download/windows target must exist on
// GitHub before `wrangler deploy` (27 Dec 2026: a release-branch deploy sent
// every download to a 1.1.22 Setup that wasn't published yet: 404).
// Use: node tools/check-worker-download.mjs && npx wrangler deploy   (from worker/: node ../tools/...)
import { INSTALLER_URL } from "../worker/measurements.mjs";

const response = await fetch(INSTALLER_URL, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(20000) }).catch((error) => ({ ok: false, status: String(error.message || error) }));
if (!response.ok) {
  console.error(`STOP: the Worker's download link does not work (${response.status}):\n  ${INSTALLER_URL}\nPublish that GitHub release asset first, or deploy from a branch whose link is live.`);
  process.exit(1);
}
console.log(`OK: download link is live (${response.status}): ${INSTALLER_URL}`);
