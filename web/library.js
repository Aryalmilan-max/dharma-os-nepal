(function () {
  'use strict';
  const data = window.DHARMA_LIBRARY;
  const core = window.DharmaLibraryCore;
  const $ = id => document.getElementById(id);
  let page = 0;
  const selected = new Set();
  const search = {skills: core.index(data.skills), sources: core.index(data.sources)};
  function selectionStatus() {
    $('selection').textContent = selected.size
      ? selected.size + ' selected across both collections. Download before leaving this page.'
      : 'Select tasks and sources to download one list. Selections last until you leave this page.';
    $('exportList').disabled = $('clearList').disabled = !selected.size;
  }
  function element(tag, text) { const node = document.createElement(tag); node.textContent = text; return node; }
  function options(id, values, caption) {
    const select = $(id); select.replaceChildren();
    const all = element('option', caption); all.value = ''; select.append(all);
    [...new Set(values)].sort().forEach(value => { const option = element('option', value); option.value = value; select.append(option); });
  }
  function reset() {
    const skills = $('mode').value === 'skills'; page = 0;
    options('filter', skills ? data.summary.families : data.sources.map(s => s.kind), 'All');
    options('topic', skills ? [] : data.sources.flatMap(s => s.topics), 'All topics');
    options('publisher', skills ? [] : data.sources.map(s => s.publisher), 'All publishers');
    $('topic').disabled = skills; $('publisher').disabled = skills;
    render();
  }
  function render() {
    const skills = $('mode').value === 'skills';
    let filtered = search[$('mode').value]($('query').value,
      skills ? {family: $('filter').value} : {kind: $('filter').value, topics: $('topic').value, publisher: $('publisher').value});
    if ($('selectedOnly').checked) filtered = filtered.filter(item => selected.has(item));
    selectionStatus();
    const result = core.paginate(filtered, page); page = result.page;
    $('status').textContent = `${result.total.toLocaleString()} matches · showing at most 25 at a time`;
    $('page').textContent = `Page ${page + 1} of ${result.pages}`;
    $('previous').disabled = page === 0; $('next').disabled = page + 1 >= result.pages;
    const container = $('results'); container.replaceChildren();
    result.records.forEach(item => {
      const card = element('article', ''); card.className = 'hero-note';
      const heading = element('h2', ''); const link = element('a', skills ? item.title : item.label);
      link.href = skills ? '../' + item.path : item.url;
      if (!skills) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
      heading.append(link); card.append(heading);
      const label = element('label', '');
      const check = element('input', '');
      check.type = 'checkbox';
      check.checked = selected.has(item);
      check.setAttribute('aria-label', 'Select ' + link.textContent);
      check.addEventListener('change', () => {
        if (check.checked) selected.add(item);
        else selected.delete(item);
        if ($('selectedOnly').checked) {
          render();
          $('selectedOnly').focus();
        } else selectionStatus();
      });
      label.append(check, ' Add to shortlist');
      card.append(label);
      if (skills) {
        card.append(element('p', `${item.family} · ${item.id}`), element('p', item.trigger), element('p', `Acceptance: ${item.acceptance}`));
        const template = element('a', 'Open blank working record (CSV)'); template.href = `../skills/${item.id}/assets/working-record.csv`; card.append(template);
      } else {
        card.append(element('p', `${item.publisher} · ${item.kind}`), element('p', item.verification_state), element('p', item.applicability), element('p', item.url));
        if (item.label_basis === 'URL_DERIVED_NOT_RETRIEVED_PAGE_TITLE') card.append(element('small', 'Navigation label derived from URL; page title not retrieved.'));
      }
      container.append(card);
    });
    if (!result.total) container.append(element('p', 'No matches. Try fewer words or clear a filter.'));
  }
  $('counts').textContent = 'Search for a task such as मर्मत or repair intake to find instructions and a blank CSV. Choose Reference URLs to look up a publication.';
  $('reset').onclick = () => {
    $('query').value = '';
    $('selectedOnly').checked = false;
    reset();
    $('query').focus();
  };
  $('clearList').onclick = () => {
    if (!window.dharmaConfirm('Remove all selected tasks and sources from this shortlist?')) return;
    selected.clear();
    $('selectedOnly').checked = false;
    render();
  };
  $('exportList').onclick = () => {
    const file = new Blob([core.shortlistCSV(selected.values())], {type: 'text/csv;charset=utf-8'});
    const link = element('a', '');
    link.href = URL.createObjectURL(file);
    link.download = 'dharma-shortlist.csv';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  };
  $('mode').addEventListener('change', reset);
  ['query', 'filter', 'topic', 'publisher', 'selectedOnly'].forEach(id => $(id).addEventListener('input', () => { page = 0; render(); }));
  $('previous').addEventListener('click', () => { page -= 1; render(); });
  $('next').addEventListener('click', () => { page += 1; render(); });
  reset();
})();
