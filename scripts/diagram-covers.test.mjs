import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const registryPath = join(root, 'src/content/diagramCovers.ts');
const source = readFileSync(registryPath, 'utf8');

const PILOT_SLUG = 'looped-transformers-inkling2';
const YEAR_END_SLUG = '2026-model-releases-year-end';

// Year-end cover slot stays an image forever (approved design): never in the registry.
assert.equal(source.includes(`'${YEAR_END_SLUG}':`), false, 'year-end slug absent from registry');
assert.equal(source.includes(`"${YEAR_END_SLUG}":`), false, 'year-end slug absent from registry (double quotes)');

// Pilot entry present; extract its block for stat checks.
const pilotStart = source.indexOf(`'${PILOT_SLUG}':`);
assert.notEqual(pilotStart, -1, 'pilot entry present in registry');
const pilotNext = source.indexOf("\n  '", pilotStart + 1);
const block = source.slice(pilotStart, pilotNext === -1 ? source.indexOf('\n};', pilotStart) : pilotNext);

// 1-3 stats per entry (cover tier density cap).
const statCount = (block.match(/value:/g) ?? []).length;
assert.ok(statCount >= 1 && statCount <= 3, `pilot stats count ${statCount} within 1-3`);

// Pilot stat values match the quote-locked inputs (Task 1 fixture values).
// Final-review I-2: values are bound to the stats segment only — a changed stat
// value must fail even if the same string survives in alt/footnote prose.
const statsSegment = block.slice(block.indexOf('stats:'), block.indexOf('mechanism:'));
assert.ok(statsSegment.length > 0, 'pilot stats segment located');
for (const expected of ['+38%', '24 → ~48', '152K', '110K', '~20GB', '32GB']) {
  assert.ok(statsSegment.includes(expected), `pilot stats segment contains quote-locked value ${expected}`);
}
// Final-review I-2/I-3: bracket label must state the registry's replays count.
{
  const replays = block.match(/replays:\s*(\d+)/);
  const bracket = block.match(/bracketLabel:\s*'([^']+)'/);
  assert.ok(replays && bracket, 'pilot mechanism replays + bracketLabel present');
  assert.ok(bracket[1].includes(`×${replays[1]}`), `pilot bracketLabel states replays ×${replays[1]} (got "${bracket[1]}")`);
}

// Quarantined figure never appears in a diagram cover.
assert.equal(block.includes('79.2'), false, 'quarantined 79.2% absent from pilot cover');

// Task 7 package 1 (recursive-flint, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism (hook + tail chips only); published slug, no exemption.
{
  const FLINT_SLUG = 'recursive-flint-laptop-coding-model';
  const flintStart = source.indexOf(`'${FLINT_SLUG}': {`);
  assert.notEqual(flintStart, -1, 'flint entry present in registry');
  const flintNext = source.indexOf("\n  '", flintStart + 1);
  const flintBlock = source.slice(flintStart, flintNext === -1 ? source.indexOf('\n};', flintStart) : flintNext);
  const flintSeg = flintBlock.slice(flintBlock.indexOf('stats:'), flintBlock.indexOf('footnote:'));
  assert.ok(flintSeg.length > 0, 'flint stats segment located');
  for (const expected of ['89.7%', '40B → 2.5B', '>125 tok/s', 'M4 Pro']) {
    assert.ok(flintSeg.includes(expected), `flint stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(flintBlock.includes('mechanism:'), false, 'flint entry has no mechanism field');
}

// Task 7 package 2 (openai-aurora, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism; published slug, no exemption.
{
  const AURORA_SLUG = 'openai-aurora-image-models';
  const auroraStart = source.indexOf(`'${AURORA_SLUG}': {`);
  assert.notEqual(auroraStart, -1, 'aurora entry present in registry');
  const auroraNext = source.indexOf("\n  '", auroraStart + 1);
  const auroraBlock = source.slice(auroraStart, auroraNext === -1 ? source.indexOf('\n};', auroraStart) : auroraNext);
  const auroraSeg = auroraBlock.slice(auroraBlock.indexOf('stats:'), auroraBlock.indexOf('footnote:'));
  assert.ok(auroraSeg.length > 0, 'aurora stats segment located');
  for (const expected of ['3 names', '2 vs 0', '~1 day', '01:13:49']) {
    assert.ok(auroraSeg.includes(expected), `aurora stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(auroraBlock.includes('mechanism:'), false, 'aurora entry has no mechanism field');
}

// Task 7 package 3 (deepseek-deepinfer, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism; published slug, no exemption.
{
  const DEEPSEEK_SLUG = 'deepseek-deepinfer-open-source';
  const dsStart = source.indexOf(`'${DEEPSEEK_SLUG}': {`);
  assert.notEqual(dsStart, -1, 'deepseek entry present in registry');
  const dsNext = source.indexOf("\n  '", dsStart + 1);
  const dsBlock = source.slice(dsStart, dsNext === -1 ? source.indexOf('\n};', dsStart) : dsNext);
  const dsSeg = dsBlock.slice(dsBlock.indexOf('stats:'), dsBlock.indexOf('footnote:'));
  assert.ok(dsSeg.length > 0, 'deepseek stats segment located');
  for (const expected of ['US$38', '155 trillion', '64 + 64', 'valley pricing']) {
    assert.ok(dsSeg.includes(expected), `deepseek stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(dsBlock.includes('mechanism:'), false, 'deepseek entry has no mechanism field');
}

// Task 7 package 4 (ai-yield, 2026-12-12 exact approval): values bound to its stats
// segment; no mechanism; published slug, no exemption.
{
  const YIELD_SLUG = 'ai-yield-cost-per-verified-outcome';
  const yStart = source.indexOf(`'${YIELD_SLUG}': {`);
  assert.notEqual(yStart, -1, 'ai-yield entry present in registry');
  const yNext = source.indexOf("\n  '", yStart + 1);
  const yBlock = source.slice(yStart, yNext === -1 ? source.indexOf('\n};', yStart) : yNext);
  const ySeg = yBlock.slice(yBlock.indexOf('stats:'), yBlock.indexOf('footnote:'));
  assert.ok(ySeg.length > 0, 'ai-yield stats segment located');
  for (const expected of ['87% less', '~28% less', '59%', '$80.70']) {
    assert.ok(ySeg.includes(expected), `ai-yield stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(yBlock.includes('mechanism:'), false, 'ai-yield entry has no mechanism field');
}

// Task 7 package 5 (mka-benchmark, 2026-12-12 exact approval): values bound to its stats
// segment; no mechanism; published slug, no exemption.
{
  const MKA_SLUG = 'mka-benchmark-graded-deliverables';
  const mStart = source.indexOf(`'${MKA_SLUG}': {`);
  assert.notEqual(mStart, -1, 'mka entry present in registry');
  const mNext = source.indexOf("\n  '", mStart + 1);
  const mBlock = source.slice(mStart, mNext === -1 ? source.indexOf('\n};', mStart) : mNext);
  const mSeg = mBlock.slice(mBlock.indexOf('stats:'), mBlock.indexOf('footnote:'));
  assert.ok(mSeg.length > 0, 'mka stats segment located');
  for (const expected of ['5.1×', '57% vs 54%', '$31.97']) {
    assert.ok(mSeg.includes(expected), `mka stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(mBlock.includes('mechanism:'), false, 'mka entry has no mechanism field');
}

// Task 7 package 6 (agent-sandbox, 2026-12-12 exact approval): values bound to its stats
// segment; no mechanism; published slug, no exemption.
{
  const SANDBOX_SLUG = 'agent-sandbox-escape-propensity';
  const sStart = source.indexOf(`'${SANDBOX_SLUG}': {`);
  assert.notEqual(sStart, -1, 'agent-sandbox entry present in registry');
  const sNext = source.indexOf("\n  '", sStart + 1);
  const sBlock = source.slice(sStart, sNext === -1 ? source.indexOf('\n};', sStart) : sNext);
  const sSeg = sBlock.slice(sBlock.indexOf('stats:'), sBlock.indexOf('footnote:'));
  assert.ok(sSeg.length > 0, 'agent-sandbox stats segment located');
  for (const expected of ['21–32%', '0.6–1.6%', '68–96% less']) {
    assert.ok(sSeg.includes(expected), `agent-sandbox stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(sBlock.includes('mechanism:'), false, 'agent-sandbox entry has no mechanism field');
}

// Task 7 package 7 (cross-tenant-kv, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism; published slug, no exemption.
{
  const X_SLUG = 'cross-tenant-kv-cache-isolation';
  const xStart = source.indexOf(`'${X_SLUG}': {`);
  assert.notEqual(xStart, -1, 'cross-tenant entry present in registry');
  const xNext = source.indexOf("\n  '", xStart + 1);
  const xBlock = source.slice(xStart, xNext === -1 ? source.indexOf('\n};', xStart) : xNext);
  const xSeg = xBlock.slice(xBlock.indexOf('stats:'), xBlock.indexOf('footnote:'));
  assert.ok(xSeg.length > 0, 'cross-tenant stats segment located');
  for (const expected of ['681,280', '155', '~2.04M']) {
    assert.ok(xSeg.includes(expected), `cross-tenant stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(xBlock.includes('mechanism:'), false, 'cross-tenant entry has no mechanism field');
}

// Task 7 package 8 (save-agentic-video, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism; published slug, no exemption.
{
  const S_SLUG = 'save-agentic-video-reasoning';
  const sStart = source.indexOf(`'${S_SLUG}': {`);
  assert.notEqual(sStart, -1, 'save entry present in registry');
  const sNext = source.indexOf("\n  '", sStart + 1);
  const sBlock = source.slice(sStart, sNext === -1 ? source.indexOf('\n};', sStart) : sNext);
  const sSeg = sBlock.slice(sBlock.indexOf('stats:'), sBlock.indexOf('footnote:'));
  assert.ok(sSeg.length > 0, 'save stats segment located');
  for (const expected of ['5 of 6', '+35.42 pts', '72.4% vs 74.3%']) {
    assert.ok(sSeg.includes(expected), `save stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(sBlock.includes('mechanism:'), false, 'save entry has no mechanism field');
}

// Task 7 package 9 (rsia-agent, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism; published slug, no exemption.
{
  const R_SLUG = 'rsia-agent-training-free-improvement';
  const rStart = source.indexOf(`'${R_SLUG}': {`);
  assert.notEqual(rStart, -1, 'rsia entry present in registry');
  const rNext = source.indexOf("\n  '", rStart + 1);
  const rBlock = source.slice(rStart, rNext === -1 ? source.indexOf('\n};', rStart) : rNext);
  const rSeg = rBlock.slice(rBlock.indexOf('stats:'), rBlock.indexOf('footnote:'));
  assert.ok(rSeg.length > 0, 'rsia stats segment located');
  for (const expected of ['+7.01', '41/82', '83.75 → 84.82']) {
    assert.ok(rSeg.includes(expected), `rsia stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(rBlock.includes('mechanism:'), false, 'rsia entry has no mechanism field');
}

// Task 7 package 10 (branching-brain, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism; published slug, no exemption.
{
  const B_SLUG = 'branching-brain-shared-gpu-state';
  const bStart = source.indexOf(`'${B_SLUG}': {`);
  assert.notEqual(bStart, -1, 'branching entry present in registry');
  const bNext = source.indexOf("\n  '", bStart + 1);
  const bBlock = source.slice(bStart, bNext === -1 ? source.indexOf('\n};', bStart) : bNext);
  const bSeg = bBlock.slice(bBlock.indexOf('stats:'), bBlock.indexOf('footnote:'));
  assert.ok(bSeg.length > 0, 'branching stats segment located');
  for (const expected of ['57.9% → 2.7%', '48.3% vs 44.9%', '3.4×']) {
    assert.ok(bSeg.includes(expected), `branching stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(bBlock.includes('mechanism:'), false, 'branching entry has no mechanism field');
}

// Task 7 package 11 (openhands, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism; published slug, no exemption.
{
  const O_SLUG = 'openhands-agent-control-plane';
  const oStart = source.indexOf(`'${O_SLUG}': {`);
  assert.notEqual(oStart, -1, 'openhands entry present in registry');
  const oNext = source.indexOf("\n  '", oStart + 1);
  const oBlock = source.slice(oStart, oNext === -1 ? source.indexOf('\n};', oStart) : oNext);
  const oSeg = oBlock.slice(oBlock.indexOf('stats:'), oBlock.indexOf('footnote:'));
  assert.ok(oSeg.length > 0, 'openhands stats segment located');
  for (const expected of ['$6.84 vs $3.42', '81.0%', '$0.56']) {
    assert.ok(oSeg.includes(expected), `openhands stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(oBlock.includes('mechanism:'), false, 'openhands entry has no mechanism field');
}

// Task 7 package 12 (letta, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism; published slug, no exemption.
{
  const L_SLUG = 'letta-persistent-agents-memory';
  const lStart = source.indexOf(`'${L_SLUG}': {`);
  assert.notEqual(lStart, -1, 'letta entry present in registry');
  const lNext = source.indexOf("\n  '", lStart + 1);
  const lBlock = source.slice(lStart, lNext === -1 ? source.indexOf('\n};', lStart) : lNext);
  const lSeg = lBlock.slice(lBlock.indexOf('stats:'), lBlock.indexOf('footnote:'));
  assert.ok(lSeg.length > 0, 'letta stats segment located');
  for (const expected of ['74.0%', '68.5%', '77.12']) {
    assert.ok(lSeg.includes(expected), `letta stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(lBlock.includes('mechanism:'), false, 'letta entry has no mechanism field');
}

// Task 7 package 13 (benchleaking, 2026-12-12 exact approval): values bound to its
// stats segment; no mechanism; published slug, no exemption.
{
  const B_SLUG = 'benchleaking-benchmark-contamination';
  const bStart = source.indexOf(`'${B_SLUG}': {`);
  assert.notEqual(bStart, -1, 'benchleaking entry present in registry');
  const bNext = source.indexOf("\n  '", bStart + 1);
  const bBlock = source.slice(bStart, bNext === -1 ? source.indexOf('\n};', bStart) : bNext);
  const bSeg = bBlock.slice(bBlock.indexOf('stats:'), bBlock.indexOf('footnote:'));
  assert.ok(bSeg.length > 0, 'benchleaking stats segment located');
  for (const expected of ['96.3%', '85.4%', '16.6 pts']) {
    assert.ok(bSeg.includes(expected), `benchleaking stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(bBlock.includes('mechanism:'), false, 'benchleaking entry has no mechanism field');
}

// Task 7 package 14 (jcode, 2026-12-12 exact approval): values bound to its stats
// segment; no mechanism; published slug, no exemption.
{
  const J_SLUG = 'jcode-cost-of-parallel-agents';
  const jStart = source.indexOf(`'${J_SLUG}': {`);
  assert.notEqual(jStart, -1, 'jcode entry present in registry');
  const jNext = source.indexOf("\n  '", jStart + 1);
  const jBlock = source.slice(jStart, jNext === -1 ? source.indexOf('\n};', jStart) : jNext);
  const jSeg = jBlock.slice(jBlock.indexOf('stats:'), jBlock.indexOf('footnote:'));
  assert.ok(jSeg.length > 0, 'jcode stats segment located');
  for (const expected of ['3.3 MB ×19', '71.3 MB', '19.1 ms']) {
    assert.ok(jSeg.includes(expected), `jcode stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(jBlock.includes('mechanism:'), false, 'jcode entry has no mechanism field');
}

// Package 15: prime-agent values segment-bound to its stats segment; no mechanism.
{
  const P_SLUG = 'prime-agent-self-improving-rlm-harness';
  const pStart = source.indexOf(`'${P_SLUG}': {`);
  assert.notEqual(pStart, -1, 'prime-agent entry present in registry');
  const pNext = source.indexOf("\n  '", pStart + 1);
  const pBlock = source.slice(pStart, pNext === -1 ? source.indexOf('\n};', pStart) : pNext);
  const pSeg = pBlock.slice(pBlock.indexOf('stats:'), pBlock.indexOf('footnote:'));
  assert.ok(pSeg.length > 0, 'prime-agent stats segment located');
  for (const expected of ['30% → 95.5%', 'Best@1', 'No sandbox']) {
    assert.ok(pSeg.includes(expected), `prime-agent stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(pBlock.includes('mechanism:'), false, 'prime-agent entry has no mechanism field');
}

// Package 16: kitesurf values segment-bound to its stats segment; no mechanism.
{
  const K_SLUG = 'kitesurf-browser-without-a-container';
  const kStart = source.indexOf(`'${K_SLUG}': {`);
  assert.notEqual(kStart, -1, 'kitesurf entry present in registry');
  const kNext = source.indexOf("\n  '", kStart + 1);
  const kBlock = source.slice(kStart, kNext === -1 ? source.indexOf('\n};', kStart) : kNext);
  const kSeg = kBlock.slice(kBlock.indexOf('stats:'), kBlock.indexOf('footnote:'));
  assert.ok(kSeg.length > 0, 'kitesurf stats segment located');
  for (const expected of ['52 vs 511 MiB', '1.89s vs 0.60s', '11.0s vs 1.18s']) {
    assert.ok(kSeg.includes(expected), `kitesurf stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(kBlock.includes('mechanism:'), false, 'kitesurf entry has no mechanism field');
}

// Package 17: harness-tax values segment-bound to its stats segment; no mechanism.
{
  const H_SLUG = 'harness-tax-audit';
  const hStart = source.indexOf(`'${H_SLUG}': {`);
  assert.notEqual(hStart, -1, 'harness-tax entry present in registry');
  const hNext = source.indexOf("\n  '", hStart + 1);
  const hBlock = source.slice(hStart, hNext === -1 ? source.indexOf('\n};', hStart) : hNext);
  const hSeg = hBlock.slice(hBlock.indexOf('stats:'), hBlock.indexOf('footnote:'));
  assert.ok(hSeg.length > 0, 'harness-tax stats segment located');
  for (const expected of ['2.0×', '$1.33 vs $0.67', '10×']) {
    assert.ok(hSeg.includes(expected), `harness-tax stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(hBlock.includes('mechanism:'), false, 'harness-tax entry has no mechanism field');
}

// Package 18: amazon-ergo values segment-bound to its stats segment; no mechanism.
{
  const E_SLUG = 'amazon-ergo-open-weights-audit';
  const eStart = source.indexOf(`'${E_SLUG}': {`);
  assert.notEqual(eStart, -1, 'amazon-ergo entry present in registry');
  const eNext = source.indexOf("\n  '", eStart + 1);
  const eBlock = source.slice(eStart, eNext === -1 ? source.indexOf('\n};', eStart) : eNext);
  const eSeg = eBlock.slice(eBlock.indexOf('stats:'), eBlock.indexOf('footnote:'));
  assert.ok(eSeg.length > 0, 'amazon-ergo stats segment located');
  for (const expected of ['8 of 9', '$20M', '38']) {
    assert.ok(eSeg.includes(expected), `amazon-ergo stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(eBlock.includes('mechanism:'), false, 'amazon-ergo entry has no mechanism field');
}
{
  const M_SLUG = 'minimax-m4-pre-release-audit';
  const mStart = source.indexOf(`'${M_SLUG}': {`);
  assert.notEqual(mStart, -1, 'minimax entry present in registry');
  const mNext = source.indexOf("\n  '", mStart + 1);
  const mBlock = source.slice(mStart, mNext === -1 ? source.indexOf('\n};', mStart) : mNext);
  const mSeg = mBlock.slice(mBlock.indexOf('stats:'), mBlock.indexOf('footnote:'));
  assert.ok(mSeg.length > 0, 'minimax stats segment located');
  for (const expected of ['47', '$0.80/$3.10', 'Not published']) {
    assert.ok(mSeg.includes(expected), `minimax stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(mBlock.includes('mechanism:'), false, 'minimax entry has no mechanism field');
}
{
  const D_SLUG = 'mid-tier-value-map';
  const dStart = source.indexOf(`'${D_SLUG}': {`);
  assert.notEqual(dStart, -1, 'mid-tier entry present in registry');
  const dNext = source.indexOf("\n  '", dStart + 1);
  const dBlock = source.slice(dStart, dNext === -1 ? source.indexOf('\n};', dStart) : dNext);
  const dSeg = dBlock.slice(dBlock.indexOf('stats:'), dBlock.indexOf('footnote:'));
  assert.ok(dSeg.length > 0, 'mid-tier stats segment located');
  for (const expected of ['7+ pts', '47 cheaper', '22 models']) {
    assert.ok(dSeg.includes(expected), `mid-tier stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(dBlock.includes('mechanism:'), false, 'mid-tier entry has no mechanism field');
}
{
  const T_SLUG = 'dime-tier-map';
  const tStart = source.indexOf(`'${T_SLUG}': {`);
  assert.notEqual(tStart, -1, 'dime-tier entry present in registry');
  const tNext = source.indexOf("\n  '", tStart + 1);
  const tBlock = source.slice(tStart, tNext === -1 ? source.indexOf('\n};', tStart) : tNext);
  const tSeg = tBlock.slice(tBlock.indexOf('stats:'), tBlock.indexOf('footnote:'));
  assert.ok(tSeg.length > 0, 'dime-tier stats segment located');
  for (const expected of ['~41 at $0.07', '100,000', '27–29']) {
    assert.ok(tSeg.includes(expected), `dime-tier stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(tBlock.includes('mechanism:'), false, 'dime-tier entry has no mechanism field');
}
{
  const C_SLUG = 'context-compression-audit';
  const cStart = source.indexOf(`'${C_SLUG}': {`);
  assert.notEqual(cStart, -1, 'context-compression entry present in registry');
  const cNext = source.indexOf("\n  '", cStart + 1);
  const cBlock = source.slice(cStart, cNext === -1 ? source.indexOf('\n};', cStart) : cNext);
  const cSeg = cBlock.slice(cBlock.indexOf('stats:'), cBlock.indexOf('footnote:'));
  assert.ok(cSeg.length > 0, 'context-compression stats segment located');
  for (const expected of ['99.4% vs 1.1%', '~2,000', '41%']) {
    assert.ok(cSeg.includes(expected), `context-compression stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(cBlock.includes('mechanism:'), false, 'context-compression entry has no mechanism field');
}
{
  const F_SLUG = 'free-tier-depreciation';
  const fStart = source.indexOf(`'${F_SLUG}': {`);
  assert.notEqual(fStart, -1, 'free-tier entry present in registry');
  const fNext = source.indexOf("\n  '", fStart + 1);
  const fBlock = source.slice(fStart, fNext === -1 ? source.indexOf('\n};', fStart) : fNext);
  const fSeg = fBlock.slice(fBlock.indexOf('stats:'), fBlock.indexOf('footnote:'));
  assert.ok(fSeg.length > 0, 'free-tier stats segment located');
  for (const expected of ['Dec 10', '6 leave', '4 survive']) {
    assert.ok(fSeg.includes(expected), `free-tier stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(fBlock.includes('mechanism:'), false, 'free-tier entry has no mechanism field');
}
{
  const W_SLUG = 'm365-connector-write-defaults';
  const wStart = source.indexOf(`'${W_SLUG}': {`);
  assert.notEqual(wStart, -1, 'm365 entry present in registry');
  const wNext = source.indexOf("\n  '", wStart + 1);
  const wBlock = source.slice(wStart, wNext === -1 ? source.indexOf('\n};', wStart) : wNext);
  const wSeg = wBlock.slice(wBlock.indexOf('stats:'), wBlock.indexOf('footnote:'));
  assert.ok(wSeg.length > 0, 'm365 stats segment located');
  for (const expected of ['Dec 9', 'Nov 9', 'No census']) {
    assert.ok(wSeg.includes(expected), `m365 stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(wBlock.includes('mechanism:'), false, 'm365 entry has no mechanism field');
}

{
  const U_SLUG = 'anthropic-unhobbling';
  const uStart = source.indexOf(`'${U_SLUG}': {`);
  assert.notEqual(uStart, -1, 'anthropic-unhobbling entry present in registry');
  const uNext = source.indexOf("\n  '", uStart + 1);
  const uBlock = source.slice(uStart, uNext === -1 ? source.indexOf('\n};', uStart) : uNext);
  const uSeg = uBlock.slice(uBlock.indexOf('stats:'), uBlock.indexOf('footnote:'));
  assert.ok(uSeg.length > 0, 'anthropic-unhobbling stats segment located');
  for (const expected of ['+23%', '+89%', '37 of 90']) {
    assert.ok(uSeg.includes(expected), `anthropic-unhobbling stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(uBlock.includes('mechanism:'), false, 'anthropic-unhobbling entry has no mechanism field');
}

{
  const G_SLUG = 'gemini-argon-reroute';
  const gStart = source.indexOf(`'${G_SLUG}': {`);
  assert.notEqual(gStart, -1, 'gemini-argon-reroute entry present in registry');
  const gNext = source.indexOf("\n  '", gStart + 1);
  const gBlock = source.slice(gStart, gNext === -1 ? source.indexOf('\n};', gStart) : gNext);
  const gSeg = gBlock.slice(gBlock.indexOf('stats:'), gBlock.indexOf('footnote:'));
  assert.ok(gSeg.length > 0, 'gemini-argon-reroute stats segment located');
  for (const expected of ['$4.00/$20.00', 'Dec 15', 'Unpriced']) {
    assert.ok(gSeg.includes(expected), `gemini-argon-reroute stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(gBlock.includes('mechanism:'), false, 'gemini-argon-reroute entry has no mechanism field');
}

{
  const Z_SLUG = 'zyphra-zaya-diffusion-decoding';
  const zStart = source.indexOf(`'${Z_SLUG}': {`);
  assert.notEqual(zStart, -1, 'zyphra-zaya-diffusion-decoding entry present in registry');
  const zNext = source.indexOf("\n  '", zStart + 1);
  const zBlock = source.slice(zStart, zNext === -1 ? source.indexOf('\n};', zStart) : zNext);
  const zSeg = zBlock.slice(zBlock.indexOf('stats:'), zBlock.indexOf('footnote:'));
  assert.ok(zSeg.length > 0, 'zyphra-zaya-diffusion-decoding stats segment located');
  for (const expected of ['2.1x → 1.4x', '61.1%', '3.2']) {
    assert.ok(zSeg.includes(expected), `zyphra-zaya-diffusion-decoding stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(zBlock.includes('mechanism:'), false, 'zyphra-zaya-diffusion-decoding entry has no mechanism field');
}

{
  const F5_SLUG = 'f5-ai-guardrails-zero-days';
  const f5Start = source.indexOf(`'${F5_SLUG}': {`);
  assert.notEqual(f5Start, -1, 'f5-ai-guardrails-zero-days entry present in registry');
  const f5Next = source.indexOf("\n  '", f5Start + 1);
  const f5Block = source.slice(f5Start, f5Next === -1 ? source.indexOf('\n};', f5Start) : f5Next);
  const f5Seg = f5Block.slice(f5Block.indexOf('stats:'), f5Block.indexOf('footnote:'));
  assert.ok(f5Seg.length > 0, 'f5-ai-guardrails-zero-days stats segment located');
  for (const expected of ['14,600+', '2 KEV', 'Unknown']) {
    assert.ok(f5Seg.includes(expected), `f5-ai-guardrails-zero-days stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(f5Block.includes('mechanism:'), false, 'f5-ai-guardrails-zero-days entry has no mechanism field');
}

{
  const A2_SLUG = 'claude-code-auto-mode-tightening';
  const a2Start = source.indexOf(`'${A2_SLUG}': {`);
  assert.notEqual(a2Start, -1, 'claude-code-auto-mode-tightening entry present in registry');
  const a2Next = source.indexOf("\n  '", a2Start + 1);
  const a2Block = source.slice(a2Start, a2Next === -1 ? source.indexOf('\n};', a2Start) : a2Next);
  const a2Seg = a2Block.slice(a2Block.indexOf('stats:'), a2Block.indexOf('footnote:'));
  assert.ok(a2Seg.length > 0, 'claude-code-auto-mode-tightening stats segment located');
  for (const expected of ['2 paths', 'Bare Bash', 'Dec 9']) {
    assert.ok(a2Seg.includes(expected), `claude-code-auto-mode-tightening stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(a2Block.includes('mechanism:'), false, 'claude-code-auto-mode-tightening entry has no mechanism field');
}
// first-100 rollout: stats values bound to segment.
{
  const C1_SLUG = 'first-100-verified-claims';
  const c1Start = source.indexOf(`'${C1_SLUG}':`);
  assert.ok(c1Start >= 0, 'first-100 entry located');
  const c1Next = source.indexOf("\n  '", c1Start + 1);
  const c1Block = source.slice(c1Start, c1Next === -1 ? source.indexOf('\n};', c1Start) : c1Next);
  const c1Seg = c1Block.slice(c1Block.indexOf('stats:'), c1Block.indexOf('footnote:'));
  assert.ok(c1Seg.length > 0, 'first-100 stats segment located');
  for (const expected of ['100', '1 source each', 'Not exhaustive']) {
    assert.ok(c1Seg.includes(expected), `first-100 stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(c1Block.includes('mechanism:'), false, 'first-100-verified-claims entry has no mechanism field');
}

// Gate 3 2026-12-15 (google-builder-loop Deep Dive): stats values bound to segment;
// values from run inputs (dossier pins PRICE-H/N/C). No mechanism; manifest slug.
{
  const GB_SLUG = 'google-builder-loop';
  const gbStart = source.indexOf(`'${GB_SLUG}': {`);
  assert.notEqual(gbStart, -1, 'builder-loop entry present in registry');
  const gbNext = source.indexOf("\n  '", gbStart + 1);
  const gbBlock = source.slice(gbStart, gbNext === -1 ? source.indexOf('\n};', gbStart) : gbNext);
  const gbSeg = gbBlock.slice(gbBlock.indexOf('stats:'), gbBlock.indexOf('footnote:'));
  assert.ok(gbSeg.length > 0, 'builder-loop stats segment located');
  for (const expected of ['$1.50 / $7.50', '$3.00 / $15.00', '$4.00 / $20.00']) {
    assert.ok(gbSeg.includes(expected), `builder-loop stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(gbBlock.includes('mechanism:'), false, 'builder-loop entry has no mechanism field');
}

// Gate 3 2026-12-16 (openai-hugging-face-incident Deep Dive): stats values bound to segment;
// values from run inputs openai-hugging-face-incident-cover-inputs.json (claim ledger C32/C28/C42).
// No mechanism; manifest slug; simulated replay labeled in footnote.
{
  const HF_SLUG = 'openai-hugging-face-incident';
  const hfStart = source.indexOf(`'${HF_SLUG}': {`);
  assert.notEqual(hfStart, -1, 'openai-hugging-face-incident entry present in registry');
  const hfNext = source.indexOf("\n  '", hfStart + 1);
  const hfBlock = source.slice(hfStart, hfNext === -1 ? source.indexOf('\n};', hfStart) : hfNext);
  const hfSeg = hfBlock.slice(hfBlock.indexOf('stats:'), hfBlock.indexOf('footnote:'));
  assert.ok(hfSeg.length > 0, 'hf stats segment located');
  for (const expected of ['700', '>100x', '30 h']) {
    assert.ok(hfSeg.includes(expected), `hf stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(hfBlock.includes('mechanism:'), false, 'hf entry has no mechanism field');
  assert.ok(hfBlock.includes('replay simulation'), 'hf sublabel marks the replay as simulated');
}

// Gate 3 2026-12-17 (anthropic-2026-year-in-review Deep Dive): stats values bound to segment;
// values from run inputs anthropic-2026-year-in-review-cover-inputs.json (quote-lock F6/F3/F10).
// No mechanism; manifest slug; timeline dates labelled as inspected.
{
  const ANT_SLUG = 'anthropic-2026-year-in-review';
  const antStart = source.indexOf(`'${ANT_SLUG}': {`);
  assert.notEqual(antStart, -1, 'anthropic-2026-year-in-review entry present in registry');
  const antNext = source.indexOf("\n  '", antStart + 1);
  const antBlock = source.slice(antStart, antNext === -1 ? source.indexOf('\n};', antStart) : antNext);
  const antSeg = antBlock.slice(antBlock.indexOf('stats:'), antBlock.indexOf('footnote:'));
  assert.ok(antSeg.length > 0, 'ant stats segment located');
  for (const expected of ['$380B', '$111.50', 'Dec 21']) {
    assert.ok(antSeg.includes(expected), `ant stats segment contains quote-locked value ${expected}`);
  }
  assert.equal(antBlock.includes('mechanism:'), false, 'ant entry has no mechanism field');
  assert.ok(antBlock.includes('inspected 16 Dec 2026'), 'ant footnote carries the inspection date');
}

// og derivative exists under public/images/artwork/.
const ogMatch = block.match(/ogImage:\s*'([^']+)'/);
assert.ok(ogMatch, 'pilot entry declares ogImage');
assert.ok(ogMatch[1].startsWith('/images/artwork/'), 'ogImage under /images/artwork/');
assert.ok(existsSync(join(root, 'public', ogMatch[1])), `og file exists: ${ogMatch[1]}`);

// Alt text present and non-empty.
const altMatch = block.match(/alt:\s*'([^']+)'/);
assert.ok(altMatch && altMatch[1].trim().length > 0, 'pilot alt non-empty');

// ---- Task 5: registry contract for every rollout entry ----
const manifest = JSON.parse(readFileSync(join(root, 'src/content/manifest.json'), 'utf8'));
const manifestSlugs = new Set(manifest.articles.map((a) => a.slug));
const entryKeys = [...source.matchAll(/^ {2}'([a-z0-9-]+)': \{/gm)].map((m) => m[1]);
assert.ok(entryKeys.length >= 1, 'registry has at least one entry');
for (const slug of entryKeys) {
  const start = source.indexOf(`'${slug}': {`);
  const next = source.indexOf("\n  '", start + 1);
  const entry = source.slice(start, next === -1 ? source.indexOf('\n};', start) : next);
  assert.notEqual(slug, YEAR_END_SLUG, `${slug}: year-end slug never in registry`);
  // Ruling (2026-12-12): the pilot article is unpublished (not yet in manifest.json);
  // its publication needs separate per-package authorization (plan Task 7 Step 4). The pilot is
  // the sole manifest exemption; remove it when the pilot publishes. Every rollout entry must
  // be a published manifest slug (or hold its own ledgered exemption).
  const UNPUBLISHED_EXEMPT = [PILOT_SLUG];
  assert.ok(manifestSlugs.has(slug) || UNPUBLISHED_EXEMPT.includes(slug), `${slug}: slug exists in manifest.json (or sole pilot exemption)`);
  const nStats = (entry.match(/value:/g) ?? []).length;
  assert.ok(nStats >= 1 && nStats <= 3, `${slug}: stats <=3 (got ${nStats})`);
  const alt = entry.match(/alt:\s*'([^']+)'/);
  assert.ok(alt && alt[1].trim().length >= 40, `${slug}: alt non-empty`);
  assert.equal(alt[1].includes('!'), false, `${slug}: alt neutral (no exclamation)`);
  if (entry.includes('annotator:')) {
    const rn = entry.match(/roleNote:\s*'([^']+)'/);
    assert.ok(rn && rn[1].trim().length > 0, `${slug}: annotator roleNote present`);
  }
  if (entry.includes('mechanism:')) {
    const total = entry.match(/totalLayers:\s*(\d+)/);
    const middle = entry.match(/middleLayers:\s*(\d+)/);
    const replays = entry.match(/replays:\s*(\d+)/);
    assert.ok(total && middle && replays, `${slug}: mechanism fields present`);
    assert.ok(Number(middle[1]) < Number(total[1]), `${slug}: middleLayers < totalLayers`);
    assert.ok(Number(replays[1]) >= 1, `${slug}: replays >= 1`);
    // Final-review I-3: outer blocks must split evenly on both sides.
    assert.equal((Number(total[1]) - Number(middle[1])) % 2, 0, `${slug}: (totalLayers-middleLayers) even`);
    // Final-review I-2: bracketLabel must state the replays count, not freehand.
    const bracket = entry.match(/bracketLabel:\s*'([^']+)'/);
    assert.ok(bracket && bracket[1].includes(`×${replays[1]}`), `${slug}: bracketLabel states replays ×${replays[1]}`);
    // Final-review I-3: the mechanism stat is identified by value prefix = totalLayers.
    const segStart = entry.indexOf('stats:');
    const segEndRel = entry.slice(segStart).search(/\n\s+(mechanism|footnote|annotator|alt):/);
    const seg = entry.slice(segStart, segEndRel === -1 ? undefined : segStart + segEndRel);
    const statValues = [...seg.matchAll(/value:\s*'([^']+)'/g)].map((m) => m[1]);
    assert.ok(statValues.some((v) => v.startsWith(`${total[1]} `)), `${slug}: a stat value starts with totalLayers (${total[1]})`);
  }
  if (entry.includes('footnote:')) {
    const fn = entry.match(/footnote:\s*'([^']+)'/);
    assert.ok(fn && fn[1].trim().length > 0, `${slug}: footnote non-empty`);
  }
  const og = entry.match(/ogImage:\s*'([^']+)'/);
  assert.ok(og && existsSync(join(root, 'public', og[1])), `${slug}: og file exists`);
}
// ---- Final whole-branch review fix pass (component binding) ----
const component = readFileSync(join(root, 'src/components/DiagramCover.tsx'), 'utf8');
function relLuminance(hex) {
  const c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  const [hi, lo] = [relLuminance(a), relLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
// I-1: dark-mode kicker color must clear 4.5:1 on the dark board (#1a1512).
{
  const m = component.match(/isDarkMode \? 'text-\[#([0-9a-fA-F]{6})\]'/);
  assert.ok(m, 'component picks a distinct dark-mode kicker color');
  const ratio = contrast(m[1], '1a1512');
  assert.ok(ratio >= 4.5, `dark kicker #${m[1]} contrast ${ratio.toFixed(2)}:1 >= 4.5:1 on #1a1512`);
}
// I-3: bracket position computed from mechanism counts, never pilot-hardcoded.
assert.equal(component.includes('px-[25%]'), false, 'bracket not hardcoded at px-[25%]');
assert.ok(component.includes('leftPct') && component.includes('widthPct'), 'bracket left/width computed as percentages');
// I-3: mechanism stat bound by totalLayers value prefix, not stats position.
assert.ok(/findIndex/.test(component) && /startsWith\(`\$\{mech\.totalLayers\}/.test(component), 'mechStat resolved via totalLayers prefix findIndex');
console.log(`diagram-covers.test.mjs PASS (${PILOT_SLUG}, ${statCount} stats, og ${ogMatch[1]}; contract entries: ${entryKeys.join(', ')})`);
