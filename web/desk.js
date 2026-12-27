'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const D = window.DHARMA_DATA, L = window.DHARMA_LIBRARY;
  const names = {all:['All collections','सबै'], study:['Study','अध्ययन'], task:['Task','कार्य'],
    domain:['Topic','विषय'], method:['Method','विधि'], observation:['Data','तथ्याङ्क'],
    source:['Source','स्रोत'], file:['My files','मेरा फाइल']};
  let ne = false, limit = 8, files = [], generation = 0;
  const t = (en, np) => ne ? np : en;
  const el = (tag, text) => {
    const item = document.createElement(tag);
    item.textContent = text;
    return item;
  };
  const selected = new Set();
  const rows = [];
  function add(kind, title, detail, href, record, date = '') {
    rows.push({kind,title,detail,href,record,date});
  }
  for (const r of D.studies) add('study', r.title, r.question, 'web/index.html#study/'+r.id, r);
  for (const r of L.skills) add('task', r.title, r.trigger, r.path, r);
  for (const r of D.domains) add('domain', r.name, r.principle, 'web/index.html#domain/'+r.id, r);
  for (const r of D.methods) add('method', r.name, r.nepal_application, 'web/index.html#methods', r);
  for (const r of D.observations) add('observation', r.indicator,
    [r.period_bs,r.value,r.unit,r.geography,r.locator].join(' · '), 'web/index.html#evidence', r, r.checked_on);
  const seen = new Set();
  for (const r of [...D.sources,...L.sources]) {
    if (!/^https?:\/\//i.test(r.url) || seen.has(r.url)) continue;
    seen.add(r.url);
    add('source', r.title || r.label, r.publisher, r.url, r, r.verification_date);
  }
  const index = window.DharmaLibraryCore.index(rows);
  function status(row) {
    if (row.kind !== 'source' && row.kind !== 'observation') return '';
    return row.date ? t('Check recorded ','जाँच मिति ')+row.date+t(' · Verify before citing',' · उद्धरणअघि जाँच्नुहोस्')
      : t('No recorded check date · Open the original','जाँच मिति छैन · मूल स्रोत हेर्नुहोस्');
  }
  function describe(container,row,brief) {
    const title = el(row.href ? 'a' : 'span', row.title);
    if (row.href) {
      title.href = row.href;
      title.target = '_blank';
      title.rel = 'noopener noreferrer';
    }
    const h = el(brief ? 'strong' : 'h3','');
    h.append(title);
    container.append(h,el('p',row.detail));
    if (status(row)) container.append(el('p',status(row)));
  }
  function report() {
    $('picked').replaceChildren();
    for (const row of selected) {
      const li = el('li','');
      describe(li,row,true);
      const remove = el('button',t('Remove','हटाउनुहोस्'));
      remove.onclick = () => { selected.delete(row); render(); };
      li.append(remove);
      $('picked').append(li);
    }
    $('empty').hidden = !!selected.size;
    $('print').disabled = !selected.size && !$('notes').value.trim();
    $('printed').textContent = $('notes').value;
  }
  function render() {
    const q = $('q').value, kind = $('kind').value;
    const result = [...window.DharmaLibraryCore.filter(files,q),
      ...(kind === 'file' ? [] : index(q,{kind:kind === 'all' ? '' : kind}))];
    const matches = kind === 'all' || kind === 'file' ? result : result.filter(r=>r.kind !== 'file');
    $('rows').replaceChildren();
    $('count').textContent = matches.length ? matches.length.toLocaleString(ne?'ne-NP':'en')+t(' results',' नतिजा')
      : t('No matches. Try fewer words or another collection.','नतिजा भेटिएन। थोरै शब्द वा अर्को समूह छान्नुहोस्।');
    for (const row of matches.slice(0,limit)) {
      const card = el('article',''), bar = el('div','');
      bar.className = 'row';
      const button = el('button','');
      function update() {
        button.textContent = selected.has(row) ? t('Added ✓','थपियो ✓') : t('+ Add','+ थप्नुहोस्');
        button.setAttribute('aria-pressed',String(selected.has(row)));
      }
      button.onclick = () => {
        if (selected.has(row)) selected.delete(row);
        else selected.add(row);
        update();
        report();
      };
      update();
      bar.append(el('span',t(...names[row.kind])),button);
      card.append(bar);
      describe(card,row,false);
      $('rows').append(card);
    }
    $('more').hidden = matches.length <= limit;
    $('message').textContent = files.length ? files.length + t(' files in this tab',' फाइल यो ट्याबमा') : '';
    $('forget').hidden = !files.length;
    report();
  }
  function translate() {
    document.documentElement.lang = ne ? 'ne' : 'en';
    document.querySelectorAll('[data-ne]').forEach(node => {
      node.dataset.en ??= node.textContent;
      node.textContent = t(node.dataset.en,node.dataset.ne);
    });
    $('lang').textContent = t('नेपाली','English');
    $('q').placeholder = t('Search studies, tasks and sources','अध्ययन, काम र स्रोत खोज्नुहोस्');
    $('q').setAttribute('aria-label',$('q').placeholder);
    $('kind').setAttribute('aria-label',t('Collection','समूह'));
    const current = $('kind').value;
    $('kind').replaceChildren(...Object.entries(names).map(([key,pair])=>new Option(t(...pair),key)));
    $('kind').value = current || 'all';
    render();
  }
  $('lang').onclick = () => { ne = !ne; translate(); };
  $('q').oninput = $('kind').onchange = () => { limit = 8; render(); };
  $('more').onclick = () => { limit += 8; render(); };
  document.querySelectorAll('.examples button').forEach(button => {
    button.onclick = () => { $('kind').value = 'all'; $('q').value = button.textContent; $('q').oninput(); };
  });
  $('notes').oninput = report;
  $('print').onclick = () => window.print();
  $('forget').onclick = () => {
    generation++;
    files.forEach(row=>selected.delete(row));
    files = [];
    $('kind').value = 'all';
    render();
  };
  $('files').onchange = async event => {
    const batch = [...event.target.files], token = ++generation;
    event.target.value = '';
    if (!batch.length) return;
    try {
      if (files.length + batch.length > 20 || [...files,...batch].reduce((sum,f)=>sum+f.size,0)>2000000 ||
          batch.some(f=>!/[.](txt|md|csv)$/i.test(f.name))) throw Error();
      const imported = await Promise.all(batch.map(async f=>{
        const text = new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer());
        if (text.includes('\0')) throw Error();
        return {kind:'file',title:f.name,detail:text.slice(0,500)+(text.length>500?'…':''),text,size:f.size};
      }));
      if (token !== generation) return;
      files.push(...imported);
      $('kind').value = 'file';
      $('q').value = '';
      $('q').oninput();
    } catch {
      if (token === generation) $('message').textContent = t('Use up to 20 UTF-8 TXT, MD or CSV files, 2 MB total.',
        'UTF-8 का TXT, MD वा CSV फाइल छान्नुहोस्। बढीमा २० फाइल, जम्मा २ MB।');
    }
  };
  translate();
})();
