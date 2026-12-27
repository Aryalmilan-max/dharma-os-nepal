/* Review actual organization findings; no network calls or automatic publishing. */
window.activeAssessment=null;
function reviewAssessment(){
  const host=document.getElementById('view'),A=window.DharmaAssessment,modules=window.DHARMA_DATA.organization_needs.modules;
  const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function file(name,body,type='text/plain'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
  host.innerHTML='<h2>Complete an organization assessment</h2><p class="description">Record findings and acceptance evidence, assign action owners, and export a bounded decision report. Unknowns remain visible. Data stays in this browser unless you download it.</p><div class="actions"><a href="#organizations">Create an assessment →</a><label class="file-label">Import assessment JSON<input id="assessment-import" type="file" accept=".json,application/json"></label><button id="assessment-load">Load saved assessment</button><button id="assessment-forget">Forget saved copy</button></div><p id="assessment-message" role="status"></p><div id="assessment-body"></div>';
  const message = text => {
    const output = document.getElementById('assessment-message');
    output.textContent = text;
  };
  const check=p=>A.validate(p,modules);
  const openPlan = plan => {
    let result = check(plan);
    if (!result.valid && result.errors.every(error => error.includes('review date precedes'))) {
      const outdated = plan.requirements.filter(item =>
        ['MET', 'NOT_APPLICABLE'].includes(item.assessment)
        && item.evidence?.some(record => record.checked_on > item.reviewed_on));
      const titles = outdated.map(item => item.title).join(', ');
      if (!window.dharmaConfirm('Evidence was checked after review for ' + titles +
          '. Open these findings as NOT_ASSESSED for a fresh review? The original file will be preserved.')) return;
      for (const item of outdated) item.assessment = 'NOT_ASSESSED';
      result = check(plan);
    }
    if (!result.valid) throw Error(result.errors.join(' '));
    if (window.activeAssessment && !window.dharmaConfirm('Replace the open assessment? Unsaved changes will be lost.')) return;
    cancelImport();
    window.activeAssessment = plan;
    render();
    message('Assessment opened. Review the evidence before using the report.');
  };
  const cancelImport = window.DharmaCore.readBackup(document.getElementById('assessment-import'), openPlan, message);
  const body = document.getElementById('assessment-body');
  body.onclick = cancelImport;
  body.oninput = event => {
    cancelImport();
    const form = event.target.closest('form');
    if (!form) return;
    if (form.dataset.pending) return;
    form.dataset.pending = 'true';
    const editingCase = form.id === 'assessment-context';
    for (const other of body.querySelectorAll('form')) {
      if (other !== form) for (const control of other.elements) control.disabled = true;
    }
    document.getElementById('finding-select').disabled = true;
    for (const button of body.querySelectorAll('.actions button[id]')) button.disabled = true;
    const hint = document.createElement('p');
    hint.className = 'mini';
    hint.setAttribute('role', 'status');
    hint.textContent = editingCase ? 'Save the case context before editing a finding.' : 'Save the finding before exporting.';
    form.append(hint);
  };
  document.getElementById('assessment-forget').onclick = () => {
    if (!window.dharmaConfirm('Delete the saved browser copy of this assessment?')) return;
    try {
      localStorage.removeItem('dharma-assessment-v1');
      message('Saved browser copy removed.');
    } catch (error) { message(error.message); }
  };
  document.getElementById('assessment-load').onclick = () => {
    try {
      const raw = localStorage.getItem('dharma-assessment-v1');
      if (!raw) return message('No saved assessment.');
      openPlan(JSON.parse(raw));
    } catch (error) { message(error.message); }
  };
  function render(){
    const plan=window.activeAssessment,body=document.getElementById('assessment-body');
    if(!plan){body.innerHTML='<p class="empty">Create a plan in Organizations, then choose Review findings, or import an exported assessment.</p>';return;}
    const v=check(plan);if(!v.valid){body.textContent=v.errors.join('; ');return;}
    const s=A.summary(plan,modules);
    const context=plan.context||{};
    body.innerHTML=`<section class="panel"><h3>${h(plan.scale)} · ${h(plan.organization_type)}</h3>${plan.is_synthetic?'<div class="notice warn">SYNTHETIC DEMONSTRATION — no real organization assessed.</div>':''}<form id="assessment-context"><div class="form-grid"><label>Case / organization reference<input id="context-ref" value="${h(context.organization_ref||'')}" placeholder="Authorized case ID; avoid private names in public files"></label><label>Locality<input id="context-locality" value="${h(context.locality||'')}" placeholder="Actual target; codes still require verification"></label><label>Reference period / calendar<input id="context-period" value="${h(context.reference_period||'')}" placeholder="Period this assessment describes"></label></div><div class="actions"><button type="submit">Save case context</button><button type="button" data-cancel>Cancel changes</button></div></form><p>${A.states.map(x=>h(x)+': '+(s.counts[x]||0)).join(' · ')}</p><div class="actions"><button id="assessment-save">Save locally</button><button id="assessment-json">Download JSON</button><button id="assessment-report">Download Markdown report</button><button id="assessment-html">Download printable HTML report</button></div><p class="mini">No readiness percentage or automatic compliance certification. Impact × urgency only orders an owner-supplied action queue. Browser storage is unencrypted; keep sensitive records in your authorized private system and use references here.</p></section><section class="panel"><h3>Edit a finding</h3><label>Requirement <select id="finding-select">${plan.requirements.map(m=>`<option value="${h(m.id)}">${h(m.title)} · ${h(m.assessment)}</option>`).join('')}</select></label><div id="finding-editor"></div></section><section class="panel"><h3>Action queue</h3><div class="table-wrap"><table><thead><tr><th>Priority</th><th>Requirement / next action</th><th>Owner</th><th>Target</th></tr></thead><tbody>${s.actions.map(a=>`<tr><td>${h(a.priority)}</td><td>${h(a.title)}<br>${h(a.action)}</td><td>${h(a.owner)}</td><td>${h(a.target_date)}</td></tr>`).join('')}</tbody></table></div><details><summary>Unresolved review items (${s.review.warnings.length})</summary><ul>${s.review.warnings.map(w=>'<li>'+h(w)+'</li>').join('')}</ul></details></section>`;
    document.getElementById('assessment-context').onsubmit=e=>{e.preventDefault();const candidate=JSON.parse(JSON.stringify(plan));candidate.context={organization_ref:document.getElementById('context-ref').value.trim(),locality:document.getElementById('context-locality').value.trim(),reference_period:document.getElementById('context-period').value.trim()};const v=check(candidate);if(!v.valid){message(v.errors.join('; '));return;}window.activeAssessment=candidate;render();message('Case context saved in this session. Save locally or download JSON to keep it.');};
    document.getElementById('assessment-save').onclick=()=>{try{localStorage.setItem('dharma-assessment-v1',JSON.stringify(plan));message('Saved locally. Download JSON for a portable backup.');}catch(e){message(e.message);}};
    document.getElementById('assessment-json').onclick=()=>file('organization-assessment.json',JSON.stringify(plan,null,2),'application/json');
    document.getElementById('assessment-html').onclick=()=>file('organization-decision-report.html',A.html(plan,modules),'text/html');
    document.getElementById('assessment-report').onclick=()=>file('organization-decision-report.md',A.markdown(plan,modules));
    body.querySelector('[data-cancel]').onclick = () => { render(); message('Case changes discarded.'); };
    const select=document.getElementById('finding-select');select.onchange=()=>editor(select.value);editor(select.value);
  }
  function editor(id){
    const plan = window.activeAssessment;
    const m = plan.requirements.find(item => item.id === id);
    if (!['organization_ref', 'locality', 'reference_period'].every(key => typeof plan.context?.[key] === 'string' && plan.context[key].trim())) {
      document.getElementById('finding-editor').textContent = 'Save a case reference, locality and period above to start recording findings.';
      return;
    }
    const evidenceRow = (entry = {}, index = -1) => `
      <fieldset class="form-grid claim-evidence" data-record="${index}">
        <legend>Evidence</legend>
        <label>Reference or title<input name="reference" value="${h(entry.reference || '')}"></label>
        <label>Page, record or test locator<input name="locator" value="${h(entry.locator || '')}"></label>
        <label>Checked on (AD)<input name="checked_on" type="date" value="${h(entry.checked_on || '')}"></label>
        <label>Source URL (optional)<input name="url" type="url" value="${h(entry.url || '')}"></label>
        <label class="full">What the evidence establishes<textarea name="finding">${h(entry.finding || '')}</textarea></label>
        <div><button type="button" data-remove>Remove evidence</button></div>
      </fieldset>`;
    const field=(label,key,value='',type='text')=>`<label>${h(label)}<input id="af-${key}" type="${type}" value="${h(value)}"></label>`;
    document.getElementById('finding-editor').innerHTML=`<p>${h(m.requirement)}</p><p class="mini"><b>Acceptance:</b> ${h(m.acceptance)}</p><form id="finding-form"><div class="form-grid"><label>Assessment<select id="af-state">${A.states.map(x=>`<option ${x===m.assessment?'selected':''}>${x}</option>`).join('')}</select></label>${field('Responsible owner / role','owner',m.owner)}<label class="full">Finding rationale<textarea id="af-rationale">${h(m.rationale||'')}</textarea></label>${field('Next action','action',m.next_action)}${field('Agreed action target (AD)','target',m.target_date,'date')}${field('Impact: 1–5, optional','impact',m.impact??'','number')}${field('Urgency: 1–5, optional','urgency',m.urgency??'','number')}${field('Acceptance evidence reference (for MET)','acceptance',m.acceptance_evidence)}${field('Reviewer role (for MET / NOT_APPLICABLE)','reviewer',m.reviewer)}${field('Review date (AD)','reviewed',m.reviewed_on,'date')}</div><div id="records">${m.evidence?.length ? m.evidence.map(evidenceRow).join('') : evidenceRow()}</div><button type="button" id="add-record">Add evidence</button><button type="submit" class="primary">Save finding</button><button type="button" id="cancel-finding">Cancel changes</button><p id="finding-errors" class="bad" role="alert"></p></form>`;
    document.getElementById('cancel-finding').onclick = () => { render(); message('Finding changes discarded.'); };
    const records = document.getElementById('records');
    const add = document.getElementById('add-record');
    add.onclick = () => {
      records.insertAdjacentHTML('beforeend', evidenceRow());
      records.lastElementChild.querySelector('input').focus();
    };
    records.onclick = event => {
      const remove = event.target.closest('[data-remove]');
      if (!remove) return;
      remove.closest('fieldset').remove();
      records.dispatchEvent(new Event('input', {bubbles:true}));
      add.focus();
    };
    document.getElementById('finding-form').onsubmit=event=>{event.preventDefault();const val=k=>document.getElementById('af-'+k).value.trim(),candidate=JSON.parse(JSON.stringify(plan)),n=candidate.requirements.find(x=>x.id===id);n.assessment=val('state');n.owner=val('owner');n.rationale=val('rationale');n.next_action=val('action');n.target_date=val('target');n.impact=val('impact')?Number(val('impact')):null;n.urgency=val('urgency')?Number(val('urgency')):null;n.acceptance_evidence=val('acceptance');n.reviewer=val('reviewer');n.reviewed_on=val('reviewed');
      n.evidence = [];
      for (const row of records.querySelectorAll('fieldset')) {
        const fields = Object.fromEntries([...row.querySelectorAll('[name]')].map(input => [input.name, input.value.trim()]));
        if (!Object.values(fields).some(Boolean) && row.dataset.record === '-1') continue;
        const entry = {...m.evidence?.[row.dataset.record], ...fields};
        if (!entry.url) delete entry.url;
        n.evidence.push(entry);
      }
      const v=check(candidate);if(!v.valid){document.getElementById('finding-errors').textContent=v.errors.join('; ');return;}window.activeAssessment=candidate;render();message('Finding saved in this session. Save locally or download JSON to keep it.');};
  }
  render();
}
