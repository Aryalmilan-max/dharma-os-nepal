'use strict';
window.addEventListener('load', async () => {
  const get = id => document.getElementById(id);
  get('lang').click();
  if (document.documentElement.lang !== 'ne') throw Error('Language');
  get('q').value = 'मर्मत intake';
  get('q').oninput();
  document.querySelector('#rows button').click();
  const files = new DataTransfer();
  files.items.add(new File(['<b>school</b>'], 'sample.txt'));
  get('files').files = files.files;
  await get('files').onchange({target:get('files')});
  if (!get('rows').textContent.includes('<b>school</b>') || get('rows').querySelector('b')) throw Error('Text');
  document.querySelector('#rows button').click();
  get('forget').click();
  if (get('picked').children.length !== 1 || get('print').disabled) throw Error('Selection');
  document.body.textContent = 'WORKBENCH_PASS';
});
