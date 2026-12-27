'use strict';
(() => {
  const get = id => document.getElementById(id);
  function change(id, value, event = 'input') {
    get(id).value = value;
    get(id).dispatchEvent(new Event(event));
  }
  function first() { return document.querySelector('#results input'); }
  change('query', 'मर्मत intake');
  if (!get('results').textContent.includes('np-shop-repair-intake')) throw Error('Repair task missing');
  first().click();
  get('reset').click();
  change('mode', 'sources', 'change');
  first().click();
  get('selectedOnly').click();
  if (get('results').children.length !== 1 || !first().checked) throw Error('Source lost');
  change('mode', 'skills', 'change');
  if (!first().checked) throw Error('Task lost');
  let output;
  const OriginalBlob = window.Blob;
  window.Blob = class extends OriginalBlob {
    constructor(parts, options) { super(parts, options); output = parts[0]; }
  };
  HTMLAnchorElement.prototype.click = function () {
    if (this.download !== 'dharma-shortlist.csv') throw Error('Unexpected download');
  };
  get('exportList').click();
  if (!output.includes('"Source"') || !output.includes('np-shop-repair-intake')) throw Error('Export incomplete');
  window.confirm = () => true;
  get('clearList').click();
  if (!get('exportList').disabled || first().checked) throw Error('Clear failed');
  document.body.textContent = 'WORKBENCH_PASS';
})();
