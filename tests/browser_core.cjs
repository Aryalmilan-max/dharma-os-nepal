/* Run: node tests/browser_core.cjs — no browser driver or external packages. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const core = require('../web/core.js');
const sandbox = {window:{}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../web/catalog.js'),'utf8'),sandbox);
const data = JSON.parse(JSON.stringify(sandbox.window.DHARMA_DATA));
const date='2026-11-12';
for(const study of data.studies) {
  const result=core.validate(study,data,date);
  assert.equal(result.structurally_valid,true,JSON.stringify(result));
  assert.equal(result.review_status,'HUMAN_REVIEW_REQUIRED');
  assert.ok(core.markdown(study,data).includes('https://'));
}
const study=structuredClone(data.studies[0]);
study.geography={country:'Nepal',level:'municipality',name:'Banganga Municipality',code_source_url:'https://censusresults.nsonepal.gov.np/local-level'};
let result=core.validate(study,data,date);
assert.equal(result.structurally_valid,true);assert.ok(result.warnings.some(w=>w.includes('geographic')));
assert.ok(core.markdown(study,data).includes('geographic mismatch'));
assert.ok(core.markdown(study,data).includes('Structural review'));
study.claims[0].evidence[0].geography='Banganga Municipality';
assert.equal(core.validate(study,data,date).structurally_valid,false);
study.claims[0].evidence=[];
assert.equal(core.validate(study,data,date).structurally_valid,false);
const circular=structuredClone(data.studies[0]);
circular.claims[2].basis=['Q4'];circular.claims[3].basis=['Q3'];
assert.ok(core.validate(circular,data,date).errors.some(e=>e.includes('Circular')));
const future=structuredClone(data.studies[0]);future.claims[0].evidence[0].checked_on='2027-01-01';
assert.equal(core.validate(future,data,date).structurally_valid,false);
for(const bad of [null,[],{}, {domain_ids:[{}],claims:[null]}]) assert.equal(core.validate(bad,data,date).structurally_valid,false);
const badProtocol=structuredClone(data.studies[0]);badProtocol.protocol={bad:'shape'};assert.equal(core.validate(badProtocol,data,date).structurally_valid,false);
const draft=core.createStudy(data.templates[0],'My question','Nepal');
result=core.validate(draft,data,date);assert.equal(result.structurally_valid,true);assert.ok(result.warnings.some(w=>w.includes('research plan')));
assert.equal(core.safeURL('javascript:alert(1)'),false);assert.equal(core.safeURL('https://user:secret@example.com'),false);assert.equal(core.safeURL('https://www.nrb.org.np/'),true);
assert.equal(core.validDate('2026-02-30'),false);assert.equal(core.validDate('2024-02-29'),true);
assert.equal(data.observations.length,50);
const raw=JSON.parse(fs.readFileSync(path.join(__dirname,'../skills/dharma-os/references/nepal-tech-intelligence/research-library.json'),'utf8'));
assert.deepEqual(data.observations,raw.observations);assert.deepEqual(data.studies,raw.studies);
const originalClaims = [
  {id:'C1', text:'First observation'},
  {id:'C3', text:'Interpretation', basis:['C1']},
  {id:'C4', text:'Different observation'}
];
assert.equal(core.nextClaimId(originalClaims), 'C2');
const updatedClaim = {id:'C1', text:'Revised observation', evidence:[{source_id:'source-a'}, {source_id:'source-b'}]};
const editedClaims = core.upsertClaim(originalClaims, updatedClaim, 0);
assert.equal(originalClaims[0].text, 'First observation');
assert.deepEqual(editedClaims[0], updatedClaim);
assert.deepEqual(editedClaims[1].basis, ['C1']);
assert.deepEqual(core.claimDependents(editedClaims, 0), ['C3']);
assert.deepEqual(core.claimDependents(editedClaims, 2), []);
assert.deepEqual(core.upsertClaim(editedClaims, {id:'C2'}, null).map(claim=>claim.id), ['C1','C3','C4','C2']);
console.log('Browser core: valid studies, authoring, malformed input, geography, source safety, dates, circular basis and catalog consistency passed.');
assert.ok(core.markdown(study, data).includes(study.geography.code_source_url));
for (const field of ['basis', 'evidence']) {
  const claim = {id:'H', kind:'hypothesis', text:'Test', [field]:null};
  assert.equal(core.validate({...draft, claims:[claim]}, data, date).structurally_valid, false);
}
async function testBackup() {
  let loaded;
  const input = {isConnected:true};
  const cancel = core.readBackup(input, data => { loaded = data; }, assert.fail);
  const backup = JSON.stringify({...draft, question:'x'.repeat(2_100_000)});
  global.confirm = () => true;
  input.files = [{size:backup.length, text:async () => backup}];
  await input.onchange();
  assert.equal(loaded.question.length, 2_100_000);
  let finish;
  input.files = [{size:5, text:() => new Promise(resolve => {finish = resolve;})}];
  const slow = input.onchange();
  cancel();
  finish('false');
  await slow;
  assert.equal(loaded.question.length, 2_100_000);
  delete global.confirm;
}
testBackup().catch(error => { console.error(error); process.exitCode = 1; });
