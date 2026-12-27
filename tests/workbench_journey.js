// Only loaded in an isolated CI copy of the offline application.
(async () => {
  const get = id => document.getElementById(id);
  function fill(id, value) {
    const input = get(id);
    input.value = value;
    input.dispatchEvent(new Event('input', {bubbles:true}));
  }
  function check(condition, reason) {
    if (!condition) throw new Error(reason);
  }
  try {
    fill('question', 'How reliable is the classroom network?');
    get('language').click();
    await Promise.resolve();
    check(get('new-study').textContent.includes('अध्ययन योजना बनाउनुहोस्'), 'Nepali form');
    get('language').click();
    await Promise.resolve();
    check(get('question').value === 'How reliable is the classroom network?', 'Preserve question');
    get('new-study').requestSubmit();
    fill('claim-kind', 'hypothesis');
    fill('claim-text', 'Network reliability may vary by room.');
    fill('claim-limits', 'No measurements yet.');
    check(get('save').disabled, 'Unfinished claim can be saved');
    get('claim-form').requestSubmit();
    get('save').click();
    const saved = JSON.parse(localStorage.getItem('dharma-os-study-v1'));
    check(saved.claims[0].id === 'C1', 'Claim did not persist');
    document.querySelector('[data-edit-claim]').click();
    fill('claim-text', 'Revised hypothesis');
    get('claim-form').requestSubmit();
    check(document.querySelector('.claims').textContent.includes('Revised hypothesis'), 'Edit lost');
    get('add-evidence').click();
    check(document.querySelectorAll('[data-evidence]').length === 2, 'Missing evidence row');
    window.addEventListener('hashchange', event => event.stopImmediatePropagation(), {capture:true});
    organizations();
    get('org-form').requestSubmit();
    get('org-review').click();
    reviewAssessment();
    fill('context-ref', 'DEMO');
    fill('context-locality', 'Nepal');
    fill('context-period', '2026');
    check(get('assessment-json').disabled, 'Stale report available');
    get('assessment-context').requestSubmit();
    get('add-record').click();
    check(document.querySelectorAll('[data-record]').length === 2, 'Missing assessment evidence');
    fill('af-rationale', 'Synthetic example');
    get('finding-form').requestSubmit();
    get('assessment-save').click();
    const plan = JSON.parse(localStorage.getItem('dharma-assessment-v1'));
    check(plan.requirements[0].rationale === 'Synthetic example', 'Finding did not persist');
    document.body.textContent = 'WORKBENCH_PASS';
  } catch (error) {
    document.body.textContent = error.stack;
  }
})();
