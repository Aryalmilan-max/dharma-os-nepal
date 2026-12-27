/* Offline UI. No analytics, network requests, external libraries or account access. */
'use strict';
const D = window.DHARMA_DATA, C = window.DharmaCore, view = document.getElementById('view');
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const link = (url, text) => C.safeURL(url) ? `<a class="source-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)} ↗</a>` : esc(text);
const list = items => '<ul>' + (items||[]).map(t=>'<li>'+esc(t)+'</li>').join('') + '</ul>';
const storeKey = 'dharma-os-study-v1';
let lang='en', draft=null;
function heading(title, description) { return `<h2>${esc(title)}</h2><p class="description">${esc(description)}</p>`; }
function download(name, text, type='text/plain') { const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([text],{type})); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); }
function translate() { document.documentElement.lang=lang; document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=el.dataset[lang];}); document.getElementById('language').textContent=lang==='en'?'नेपाली':'English'; }
document.getElementById('language').addEventListener('click',()=>{lang=lang==='en'?'ne':'en';translate();});
function filtered(text, query) { const q=query.trim().toLowerCase(); const qs=[q]; for(const [ne,en] of Object.entries(D.aliases)) if(q.includes(ne)) qs.push(q.replace(ne,en.toLowerCase())); return qs.some(s=>text.toLowerCase().includes(s)); }
function bindSearch(render) { const input=document.getElementById('query'); if(input) input.addEventListener('input',()=>render(input.value)); const select=document.getElementById('filter'); if(select) select.addEventListener('change',()=>render(input?input.value:'')); }
function searchBar(placeholder, choices=[]) { return `<div class="toolbar"><label class="sr" for="query">Search</label><input id="query" type="search" placeholder="${esc(placeholder)}" autocomplete="off">${choices.length?`<label class="sr" for="filter">Filter</label><select id="filter">${choices.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select>`:''}</div><p id="result-count" class="count" aria-live="polite"></p><div id="results" class="grid"></div>`; }
function results(items, renderer) { document.getElementById('result-count').textContent=items.length+' matching records'; document.getElementById('results').innerHTML=items.length?items.map(renderer).join(''):'<p class="empty wide">No match in this bundled snapshot. Try a broader term or inspect coverage gaps; absence here does not establish absence in Nepal.</p>'; }
function domainCard(d) { const studies=D.studies.filter(s=>s.domain_ids.includes(d.id)); return `<article class="card"><div class="topline"><span class="id">${esc(d.id)}</span><span class="tag">${esc(d.branch)}</span></div><h3>${esc(d.name)}</h3><p>${esc(d.principle)}</p><p class="mini">${d.leaves.length} research topics · ${studies.length} selected desk studies</p><a href="#domain/${d.id}">Explore this branch →</a></article>`; }
function explore() {
  view.innerHTML=heading('Find your research branch','Search in English or selected Nepali terms. These branches define questions to investigate; they are not completed findings.')+searchBar('Try smartboard, cybersecurity, शिक्षा, बजार…',[['all','All branches'],...Array.from(new Set(D.domains.map(d=>d.branch))).map(b=>[b,b])]);
  const render=q=>{const branch=document.getElementById('filter').value;results(D.domains.filter(d=>(branch==='all'||d.branch===branch)&&filtered(JSON.stringify(d),q)),domainCard);}; bindSearch(render); render('');
}
function domain(id) {
  const d=D.domains.find(d=>d.id===id); if(!d) return missing();
  const sources=D.sources.filter(s=>d.candidate_source_ids.includes(s.id));
  view.innerHTML=`<div class="detail"><a class="back" href="#explore">← All domains</a>${heading(d.id+' · '+d.name,d.principle)}<div class="notice">Research requirements. Candidate source links do not establish that this branch has been fully studied.</div><div class="actions"><a class="primary" href="#workspace">Build a study</a></div><h3>Research leaves</h3>${d.leaves.map(l=>`<details><summary>${esc(l.id)} · ${esc(l.name)}</summary><p>${esc(l.nepal_scope)}</p><h4>Evidence to obtain</h4>${list(l.evidence_required)}</details>`).join('')}<h3>Candidate source routes</h3>${sources.map(sourceCard).join('')}<h3>Related worked studies</h3>${D.studies.filter(s=>s.domain_ids.includes(id)).map(studyCard).join('')||'<p>No completed desk study is bundled for this domain yet.</p>'}</div>`;
}
function sourceCard(s) { return `<article class="card"><div class="topline"><span class="id">${esc(s.id)}</span><span class="tag review">source route</span></div><h3>${esc(s.title)}</h3><p>${esc(s.publisher)} · checked ${esc(s.verification_date||'UNKNOWN')}</p><p>${esc(s.verification_status||s.verification_method||'Read the record for verification limits')}</p><p>${esc(Array.isArray(s.limitations)?s.limitations.join(' '):s.limitations)}</p>${link(s.url,'Open owning source')} <button type="button" data-cite="${esc(s.id)}">Export RIS</button></article>`; }
function observationCard(o) {return `<article class="card"><div class="topline"><span class="tag">${esc(o.period_type)}</span><span class="mini">${esc(o.period_bs)}</span></div><h3>${esc(o.indicator)}</h3><div class="numeric">${Number(o.value).toLocaleString('en-US')}</div><div class="metric-unit">${esc(o.unit)} · ${esc(o.reference_period)}</div><p>${esc(o.definition)}</p><p class="mini">${esc(o.geography)} · ${esc(o.locator)} · checked ${esc(o.checked_on)}</p>${link(D.sources.find(s=>s.id===o.source_id).url,'Inspect original table')}</article>`;}
function evidence() {
  view.innerHTML=heading('Inspect evidence, not just topic counts','A selected national payment sample and annotated source routes. Retain the original period, unit, geographic level and limitations.')+`<div class="actions"><a class="secondary" href="../data/payment-observations.csv" download>Download payment CSV</a><a href="#study/qr-growth">Reproduce a growth calculation →</a></div>`+searchBar('Search payments, QR, labour, PPMO…',[['observations','Measured observations'],['sources','Source routes']]);
  const render=q=>{const measured=document.getElementById('filter').value==='observations'; const records=measured?D.observations:D.sources;results(records.filter(r=>filtered(JSON.stringify(r),q)),measured?observationCard:sourceCard);};bindSearch(render);render('');
}
function studyCard(s) {return `<article class="card"><div class="topline"><span class="tag review">${esc(s.status)}</span><span class="mini">${s.claims.length} claims</span></div><h3>${esc(s.title)}</h3><p>${esc(s.question)}</p><a href="#study/${esc(s.id)}">Follow the evidence →</a></article>`;}
function studies() {
  view.innerHTML=heading('Worked studies you can inspect','Maintainer-authored desk studies, with explicit facts, reasoning, calculations and unresolved work. These are not field trials or independent academic peer review.')+'<div class="grid">'+D.studies.map(studyCard).join('')+'</div><div class="notice">Reproduce, challenge or improve a study. A useful contradiction is a contribution.</div>';
}
function study(id) {
  const s=D.studies.find(s=>s.id===id);if(!s)return missing();
  view.innerHTML=`<div class="detail"><a href="#studies">← Worked studies</a>${heading(s.title,s.question)}<p class="mini">${esc(s.status)} · ${esc(s.geography.name)} · ${esc(s.reference_period)}</p><div class="actions"><button id="study-json">Download JSON</button><button id="study-md">Download Markdown</button><button id="study-copy">Use as my draft</button><button id="print">Print / save PDF</button></div>${s.claims.map(c=>`<article class="card"><span class="tag ${c.kind==='fact'?'':'review'}">${esc(c.id)} · ${esc(c.kind)}</span><h3>${esc(c.text)}</h3>${c.basis?'<p>Basis: '+esc(c.basis.join(', '))+'</p>':''}${(c.evidence||[]).map(e=>{const src=D.sources.find(s=>s.id===e.source_id);return `<p>${esc(e.relation)}: ${link(src.url,src.title)}<br><small>${esc(e.locator)} · ${esc(e.reference_period)} · ${esc(e.geography)} · checked ${esc(e.checked_on)}</small></p>`;}).join('')}<p><strong>Limits:</strong> ${esc(c.limitations)}</p></article>`).join('')}<h3>Study limitations</h3>${list(s.limitations)}<h3>Next work</h3>${list(s.next_actions)}<div class="notice">Structural checks cannot certify truth, sampling quality, causal inference, academic approval or current compliance.</div></div>`;
  document.getElementById('study-json').onclick=()=>download(s.id+'.json',JSON.stringify(s,null,2),'application/json');
  document.getElementById('study-md').onclick=()=>download(s.id+'.md',C.markdown(s,D));
  document.getElementById('study-copy').onclick=()=>{
    if (draft && !window.dharmaConfirm('Replace the open study with this example? Unsaved changes will be lost.')) return;
    draft=JSON.parse(JSON.stringify(s));draft.id='my-study';draft.status='draft';location.hash='workspace';};document.getElementById('print').onclick=()=>window.print();
}
function methods() {
  view.innerHTML=heading('Choose a method that fits the decision','Read the evidence requirements and the error each method helps prevent. A framework is analytical guidance, not an observed Nepal outcome.')+searchBar('Try sampling, denominator, cash flow, market…');
  const render=q=>results(D.methods.filter(m=>filtered(JSON.stringify(m),q)),m=>`<article class="card"><span class="tag">${esc(m.kind)}</span><h3>${esc(m.name)}</h3><p>${esc(m.nepal_application)}</p><details><summary>Evidence and failure mode</summary>${list(m.required_evidence)}<p><strong>Avoid:</strong> ${esc(m.failure_to_avoid)}</p></details></article>`);bindSearch(render);render('');
}
function reviewHTML(check) {return `<p class="${check.errors.length?'bad':'good'}">${check.errors.length?'Fix '+check.errors.length+' structural issues':'No structural errors detected'} · ${check.evidence_links} evidence links</p><p class="mini">Human review is always required. This result does not certify truth or research quality.</p>`+list([...check.errors.map(e=>'ERROR: '+e),...check.warnings.map(e=>'REVIEW: '+e)]);}
function workspace() {
  view.innerHTML=heading('Build a study you can review','Choose a protocol, add source-backed claims, inspect gaps, and export your work. Nothing is sent to a server. Nepali interface labels do not translate source material.')+`<section class="panel"><h3>1. Choose a starting point</h3><form id="new-study"><div class="form-grid"><label>Protocol<select id="template">${D.templates.map(t=>`<option value="${t.id}">${esc(t.title)}</option>`).join('')}</select></label><label>Locality<input id="locality" value="Nepal" required maxlength="200"></label><label class="full">Research question<textarea id="question" required maxlength="2000" placeholder="One answerable question, a defined population and a period"></textarea></label></div><div class="actions"><button class="primary" type="submit">Create research plan</button><button id="load" type="button">Load saved draft</button><button id="forget" type="button">Forget saved draft</button><label class="file-label">Import JSON<input id="import" type="file" accept="application/json,.json"></label></div></form><p class="mini">Creating a plan or importing a study replaces the open draft. Save and Forget affect the saved browser copy. Keep private or identifiable participant information out of shareable artifacts.</p><p id="workspace-message" role="status"></p></section><div id="draft"></div>`;
  const replace = study => {
    if (draft && !window.dharmaConfirm('Replace the open study? Unsaved changes will be lost.')) return;
    cancelImport();
    draft = study;
    renderDraft();
    message('Study opened. Save in this browser or download JSON to keep your work.');
    document.getElementById('draft-period').focus();
  };
  const openBackup = study => {
    const check = C.validate(study, D);
    if (check.errors.length) throw Error('Cannot open study. ' + check.errors.join(' '));
    replace(study);
  };
  const cancelImport = C.readBackup(document.getElementById('import'), openBackup, message);
  document.getElementById('draft').oninput = cancelImport;
  document.getElementById('draft').onclick = cancelImport;
  document.getElementById('new-study').onsubmit = event => {
    event.preventDefault();
    const template = D.templates.find(t => t.id === document.getElementById('template').value);
    const question = document.getElementById('question').value.trim();
    const locality = document.getElementById('locality').value.trim();
    if (!question || !locality) return message('Enter a research question and locality.');
    replace(C.createStudy(template, question, locality));
  };
  document.getElementById('load').onclick = () => {
    try {
      const raw = localStorage.getItem(storeKey);
      if (!raw) return message('No saved draft in this browser.');
      openBackup(JSON.parse(raw));
    } catch (error) { message(error.message); }
  };
  document.getElementById('forget').onclick=()=>{
    try {
      if (!window.dharmaConfirm('Delete the saved browser copy of this study?')) return;
      localStorage.removeItem(storeKey);
      message('Saved browser draft removed. The open draft and downloaded files are still available.');
    } catch(e) {
      message(e.message);
    }
  };
  renderDraft();
}
function message(text) {
  const output = document.getElementById('workspace-message');
  output.textContent = text;
  output.scrollIntoView({block:'nearest'});
}
function syncDraft(){if(!draft)return;draft.reference_period=document.getElementById('draft-period').value.trim();draft.geography.level=document.getElementById('draft-level').value;const code=document.getElementById('draft-code').value.trim();if(code)draft.geography.code_source_url=code;else delete draft.geography.code_source_url;}
function renderDraft(editIndex = null){const el=document.getElementById('draft');if(!draft){el.innerHTML='<p class="empty">No study open. Choose a protocol above or open a worked study.</p>';return;}
  el.innerHTML=`<section class="panel"><h3>2. Establish the scope</h3><h4>${esc(draft.title)}</h4><div class="form-grid"><label>Reference period<input id="draft-period" value="${esc(draft.reference_period)}" required></label><label>Geographic level<select id="draft-level">${['national','province','district','municipality','ward','institution'].map(l=>`<option ${l===draft.geography.level?'selected':''}>${l}</option>`).join('')}</select></label><label class="full">Owning source for local identity/boundary (optional for national study)<input id="draft-code" type="url" value="${esc(draft.geography.code_source_url||'')}" placeholder="https://…"></label></div><p class="mini">${esc(draft.geography.name)} · ${esc(draft.domain_ids.join(', '))}</p><details><summary>Protocol and questions</summary>${list(draft.protocol)}${list(draft.questions)}</details></section><section class="panel">${claimEditor(editIndex)}</section><section class="panel"><h3>4. Review and export</h3><div class="actions"><button id="check">Check evidence structure</button><button id="save" ${editIndex === null ? '' : 'disabled'}>Save in this browser</button><button id="export-json" ${editIndex === null ? '' : 'disabled'}>Export JSON</button><button id="export-md" ${editIndex === null ? '' : 'disabled'}>Export Markdown</button></div>${editIndex === null ? '' : '<p class="mini">Update or cancel the claim edit before saving or exporting.</p>'}<div id="review" aria-live="polite">${reviewHTML(C.validate(draft,D))}</div><p class="mini">Download JSON for a portable backup. Browser storage can be cleared and is not encrypted. Files are never uploaded by this interface.</p></section>`;
  el.querySelectorAll('#draft-period,#draft-level,#draft-code').forEach(x=>x.oninput=()=>syncDraft());
  bindClaimEditor(el, editIndex);
  document.getElementById('check').onclick=()=>{syncDraft();document.getElementById('review').innerHTML=reviewHTML(C.validate(draft,D));};
  document.getElementById('save').onclick=()=>{syncDraft();try{const check=C.validate(draft,D);if(check.errors.length)throw Error('Fix structural errors before saving.');localStorage.setItem(storeKey,JSON.stringify(draft));message('Draft saved in this browser. Export JSON for a portable backup.');}catch(e){message(e.message);}};
  document.getElementById('export-json').onclick = () => {
    syncDraft();
    const check = C.validate(draft, D);
    if (check.errors.length) {
      document.getElementById('review').innerHTML = reviewHTML(check);
      return;
    }
    download('dharma-study.json', JSON.stringify(draft, null, 2), 'application/json');
  };
  document.getElementById('export-md').onclick=()=>{syncDraft();const check=C.validate(draft,D);if(check.errors.length){document.getElementById('review').innerHTML=reviewHTML(check);return;}download('dharma-study.md',C.markdown(draft,D));};
}
function claimEditor(editIndex) {
  const claim = draft.claims[editIndex];
  const kinds = [
    ['fact', 'Fact — requires evidence'], ['inference', 'Inference — requires basis'],
    ['hypothesis', 'Hypothesis — untested'], ['recommendation', 'Recommendation — requires basis']
  ];
  return `<h3>3. Record and revise claims</h3>
    <form id="claim-form">
      <div class="form-grid">
        <label>Claim kind<select id="claim-kind">${kinds.map(([value, label]) =>
          `<option value="${value}" ${value === claim?.kind ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
        <label>Claim ID<input id="claim-id" required ${claim ? 'readonly' : 'pattern="[A-Za-z0-9_\\x2D]+"'}
          value="${esc(claim?.id ?? C.nextClaimId(draft.claims))}"></label>
        <label class="full">Claim text<textarea id="claim-text" required>${esc(claim?.text)}</textarea></label>
        <label>Basis claim IDs (comma separated)<input id="claim-basis" placeholder="C1, C2"
          value="${esc(Array.isArray(claim?.basis) ? claim.basis.join(', ') : '')}"></label>
        <label>Limitations<input id="claim-limits" ${claim ? '' : 'required'} placeholder="What does the evidence leave unresolved?"
          value="${esc(claim?.limitations)}"></label>
      </div>
      <div id="claim-evidence"><h4>Evidence</h4>${(claim?.evidence?.length ? claim.evidence : [{}]).map(evidenceFields).join('')}</div>
      <div class="actions">
        <button id="add-evidence" type="button">Add evidence source</button>
        <button type="submit">${claim ? 'Update claim' : 'Add claim'}</button>
        ${claim ? '<button id="cancel-claim-edit" type="button">Cancel edit</button>' : '<button id="clear-claim" type="button" hidden>Clear claim</button>'}
      </div>
      <p id="claim-status" role="status"></p>
    </form>
    <ul class="claims">${draft.claims.map((item, index) => `<li>
      <span class="tag">${esc(item.id)} · ${esc(item.kind)}</span>
      <button type="button" data-edit-claim="${index}" ${claim ? 'disabled' : ''} aria-label="Edit claim ${esc(item.id)}">Edit</button>
      <button type="button" data-remove-claim="${index}" ${claim ? 'disabled' : ''} aria-label="Remove claim ${esc(item.id)}">Remove</button>
      <p>${esc(item.text)}</p>
      ${item.basis?.length ? `<p class="mini">Based on ${esc(item.basis.join(', '))}</p>` : ''}
      ${item.evidence?.length ? `<details><summary>Sources (${item.evidence.length})</summary>
        ${list(item.evidence.map(e => e.relation + ' · ' + e.source_id + ' · ' + e.locator + ' · ' + e.checked_on))}</details>` : ''}
      </li>`).join('')}</ul>`;
}
function evidenceFields(evidence = {}, index = -1) {
  const relations = [['supports', 'Supports'], ['contradicts', 'Contradicts'], ['context', 'Context only']];
  return `<fieldset class="form-grid claim-evidence" data-evidence="${index}">
    <legend>Evidence source</legend>
    <label>Source record<select name="source_id"><option value="">Select a source</option>${D.sources.map(source =>
      `<option value="${esc(source.id)}" ${source.id === evidence.source_id ? 'selected' : ''}>${esc(source.id + ' · ' + source.title)}</option>`).join('')}</select></label>
    <label>Relation<select name="relation">${relations.map(([value, label]) =>
      `<option value="${value}" ${value === evidence.relation ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
    <label>Page / table / clause<input name="locator" value="${esc(evidence.locator)}"></label>
    <label>Date checked (AD)<input name="checked_on" type="date" value="${esc(evidence.checked_on ?? new Date().toISOString().slice(0,10))}"></label>
    <label>Evidence reference period<input name="reference_period" value="${esc(evidence.reference_period)}"></label>
    <label>Evidence geography<input name="geography" value="${esc(evidence.geography ?? draft.geography.name)}"></label>
    <div><button type="button" data-remove-evidence>Remove evidence row</button></div>
  </fieldset>`;
}
function bindClaimEditor(el, editIndex) {
  const form = document.getElementById('claim-form');
  const status = document.getElementById('claim-status');
  const fields = document.getElementById('claim-evidence');
  const addEvidence = document.getElementById('add-evidence');
  addEvidence.onclick = () => {
    fields.insertAdjacentHTML('beforeend', evidenceFields());
    fields.lastElementChild.querySelector('select').focus();
  };
  fields.onclick = event => {
    const button = event.target.closest('[data-remove-evidence]');
    if (!button) return;
    button.closest('[data-evidence]').remove();
    form.oninput();
    addEvidence.focus();
  };
  form.oninput = () => {
    status.textContent = 'Finish this claim or clear the form before saving the study.';
    for (const id of ['save', 'export-json', 'export-md']) document.getElementById(id).disabled = true;
    if (editIndex === null) document.getElementById('clear-claim').hidden = false;
  };
  if (editIndex === null) {
    document.getElementById('clear-claim').onclick = () => {
      renderDraft();
      document.getElementById('claim-text').focus();
    };
  }
  form.onsubmit = event => {
    event.preventDefault();
    syncDraft();
    const value = id => document.getElementById(id).value.trim();
    const evidence = [];
    for (const row of fields.querySelectorAll('[data-evidence]')) {
      const values = Object.fromEntries([...row.querySelectorAll('[name]')].map(input => [input.name, input.value.trim()]));
      const previous = draft.claims[editIndex]?.evidence?.[row.dataset.evidence];
      if (!previous && !values.source_id && !values.locator && !values.reference_period
          && values.relation === 'supports' && values.geography === draft.geography.name) continue;
      evidence.push({...previous, ...values});
    }
    const basis = value('claim-basis').split(',').map(id => id.trim()).filter(Boolean);
    const claim = {
      ...draft.claims[editIndex],
      id: draft.claims[editIndex]?.id ?? value('claim-id'),
      text: value('claim-text'),
      kind: value('claim-kind'),
      limitations: value('claim-limits'),
      basis,
      evidence
    };
    const candidate = {...draft, claims: C.upsertClaim(draft.claims, claim, editIndex)};
    const check = C.validate(candidate, D);
    if (check.errors.length) {
      document.getElementById('review').innerHTML = reviewHTML(check);
      status.textContent = check.errors[0];
      return;
    }
    const affected = editIndex === null ? [] : C.claimDependents(draft.claims, editIndex);
    draft = candidate;
    renderDraft();
    const update = editIndex === null ? 'Claim added.' : 'Claim updated.';
    document.getElementById('claim-status').textContent = affected.length
      ? update + ' Review these dependent claims: ' + affected.join(', ')
      : update;
    document.getElementById('claim-text').focus();
  };
  const cancel = document.getElementById('cancel-claim-edit');
  if (cancel) cancel.onclick = () => {
    syncDraft();
    renderDraft();
    el.querySelector(`[data-edit-claim="${editIndex}"]`).focus();
  };
  el.querySelectorAll('[data-edit-claim]').forEach(button => button.onclick = () => {
    if (!discardPendingChanges()) return;
    syncDraft();
    renderDraft(Number(button.dataset.editClaim));
    document.getElementById('claim-text').focus();
  });
  el.querySelectorAll('[data-remove-claim]').forEach(button => button.onclick = () => {
    const index = Number(button.dataset.removeClaim);
    const dependents = C.claimDependents(draft.claims, index);
    if (dependents.length) {
      status.textContent = `Update dependent claims first: ${dependents.join(', ')}.`;
      return;
    }
    if (!window.dharmaConfirm('Remove this claim and its evidence? Any unfinished claim text will also be cleared.')) return;
    syncDraft();
    draft = {...draft, claims: draft.claims.filter((_, position) => position !== index)};
    renderDraft();
    document.getElementById('claim-status').textContent = 'Claim removed.';
    document.getElementById('claim-text').focus();
  });
}
function coverage(){const covered=D.domains.filter(d=>D.studies.some(s=>s.domain_ids.includes(d.id))).length;view.innerHTML=heading('Coverage you can audit','Breadth and completed evidence are separate. This workspace makes the remaining work visible rather than treating a taxonomy as a completed thesis.')+`<div class="grid"><article class="card"><span class="numeric">${D.observations.length}</span><h3>selected payment observations</h3><p>Ten national series × five printed periods from one NRB publication. They overlap the original ten-observation sample; do not add the counts together.</p></article><article class="card"><span class="numeric">${D.studies.length}</span><h3>maintainer desk studies</h3><p>${covered} domains have a linked study. A link establishes selected relevance, not complete domain coverage.</p></article><article class="card"><span class="numeric">${D.templates.length}</span><h3>research protocols</h3><p>Practical starting points for students, businesses, tenders, schools, engineering and media checks.</p></article></div><div class="notice warn">No continuous media monitor, verified directory of every municipal website, national field survey or full engineering certification is supplied. See individual source dates and review states.</div><div class="actions"><a href="../data/domain-coverage.csv" download>Download domain coverage CSV</a><a href="../docs/coverage-and-limitations.md">Read limitations</a></div><div class="table-wrap"><table><thead><tr><th>Domain</th><th>Topics</th><th>Linked studies</th><th>Research state</th></tr></thead><tbody>${D.domains.map(d=>{const n=D.studies.filter(s=>s.domain_ids.includes(d.id)).length;return `<tr><td><a href="#domain/${d.id}">${esc(d.id+' · '+d.name)}</a></td><td>${d.leaves.length}</td><td>${n}</td><td>${n?'Selected desk evidence':'Research requirements only'}</td></tr>`;}).join('')}</tbody></table></div>`;}
function missing(){view.innerHTML=heading('Record not found','This ID is not in the bundled snapshot. Return to Explore or inspect the coverage ledger.');}
function discardPendingChanges() {
  const clear = document.getElementById('clear-claim');
  if (document.querySelector('form[data-pending]')) return window.dharmaConfirm('Discard unsaved assessment changes?');
  return !(clear && !clear.hidden || document.getElementById('cancel-claim-edit'))
    || window.dharmaConfirm('Discard the unfinished claim?');
}
function route(){
  const [page,id]=(location.hash.slice(1)||'explore').split('/');
  document.querySelector('.hero').hidden = page !== 'explore';
  document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});const routes={explore,evidence,studies,methods,workspace,coverage,organizations,review:reviewAssessment,domain:()=>domain(id),study:()=>study(id)};(Object.prototype.hasOwnProperty.call(routes,page)?routes[page]:missing)();translate();}
view.addEventListener('click',e=>{const button=e.target.closest('[data-cite]');if(!button)return;const s=D.sources.find(s=>s.id===button.dataset.cite);const clean=v=>String(v).replace(/[\r\n]/g,' ');download(s.id+'.ris',['TY  - ELEC','ID  - '+clean(s.id),'TI  - '+clean(s.title),'AU  - '+clean(s.publisher),'UR  - '+clean(s.url),'Y2  - '+clean(s.verification_date||''),'ER  - ',''].join('\n'));});
window.addEventListener('hashchange', event => {
  if (!discardPendingChanges()) {
    history.replaceState(null, '', event.oldURL);
    return;
  }
  route();
  document.getElementById('content').focus();
  document.querySelector('nav').scrollIntoView({block:'start'});
});
route();

function organizations() {
  const n=D.organization_needs;
  view.innerHTML=heading('Requirements for your organization','Select operating complexity and sector. Criticality and sensitive data can increase requirements at any size. These profiles are authored assessment guidance, not statutory classifications or verified audits.')+`<form id="org-form" class="panel"><div class="form-grid"><label>Scale<select id="org-scale">${n.scales.map(s=>`<option value="${s.id}">${esc(s.title)}</option>`).join('')}</select></label><label>Organization type<select id="org-type">${n.organization_types.map(s=>`<option value="${s.id}">${esc(s.title)}</option>`).join('')}</select></label><label><span><input type="checkbox" id="org-critical"> Critical service / low downtime tolerance</span></label><label><span><input type="checkbox" id="org-sensitive"> Sensitive data</span></label></div><div class="actions"><button type="submit" class="primary">Build assessment</button></div></form><div id="org-plan"></div>`;
  document.getElementById('org-form').onsubmit=e=>{e.preventDefault();
    const size=n.scales.find(s=>s.id===document.getElementById('org-scale').value),type=n.organization_types.find(s=>s.id===document.getElementById('org-type').value);
    const selected=new Set([...size.modules,...type.modules]);
    if(document.getElementById('org-critical').checked) ['continuity','security','governance','delivery'].forEach(id=>selected.add(id));
    if(document.getElementById('org-sensitive').checked) ['security','governance'].forEach(id=>selected.add(id));
    const plan={status:'ASSESSMENT_PLAN_NOT_AN_AUDIT',country:'Nepal',scale:size.title,organization_type:type.title,critical_service:document.getElementById('org-critical').checked,sensitive_data:document.getElementById('org-sensitive').checked,sector_question:type.sector_question,context_questions:n.context_questions,requirements:n.modules.filter(m=>selected.has(m.id)).map(m=>({...m,assessment:'NOT_ASSESSED',evidence:[],owner:'TO_BE_ASSIGNED',priority:'TO_BE_JUSTIFIED',gap:'Current-state evidence required'})),required_outputs:n.required_outputs,limitations:n.limits};
    document.getElementById('org-plan').innerHTML=`<h3>${esc(size.title)} · ${esc(type.title)}</h3><p>${esc(type.sector_question)}</p><div class="notice">Assessment plan — ${plan.requirements.length} requirement areas. No requirement has been verified or prioritized yet.</div><div class="actions"><button id="org-review" class="primary">Review findings →</button><button id="org-export">Download assessment JSON</button></div><h3>Context to establish</h3>${list(n.context_questions)}<div class="grid">${plan.requirements.map(m=>`<article class="card"><span class="tag review">NOT ASSESSED</span><h3>${esc(m.title)}</h3><p>${esc(m.requirement)}</p><details><summary>Evidence, deliverable and acceptance</summary><p><b>Collect:</b> ${esc(m.evidence_to_collect)}</p><p><b>Produce:</b> ${esc(m.deliverable)}</p><p><b>Test:</b> ${esc(m.acceptance)}</p></details><a href="#domain/${m.domain_id}">Research branch →</a></article>`).join('')}</div><h3>Required outputs</h3>${list(n.required_outputs)}<h3>Limits</h3>${list(n.limits)}`;
    document.getElementById('org-review').onclick = () => {
      if (window.activeAssessment && !window.dharmaConfirm('Replace the current assessment? Unsaved findings will be lost.')) return;
      window.activeAssessment = plan;
      location.hash = 'review';
    };
    document.getElementById('org-export').onclick=()=>download('organization-assessment.json',JSON.stringify(plan,null,2),'application/json');
  };
}
