/* Shared deterministic filtering: no network or private data. */
(function (root) {
  'use strict';
  const aliases = new Map(Object.entries({
    "विद्यालय": "school",
    "स्कुल": "school",
    "स्कूल": "school",
    "शिक्षक": "teacher",
    "मर्मत": "repair",
    "पसल": "shop",
    "बैंक": "bank",
    "बैङ्क": "bank",
    "खरिद": "procurement",
    "टेन्डर": "tender",
    "बोलपत्र": "bid",
    "अनुसन्धान": "research",
    "भुक्तानी": "payment",
    "गोपनीयता": "privacy",
    "सुरक्षा": "security",
    "नेटवर्क": "network",
    "ब्याकअप": "backup",
    "तालिम": "training",
    "कम्प्युटर": "computer"
}));
  function index(rows) {
    const texts = rows.map(row => JSON.stringify(row).normalize().toLowerCase());
    return (query = '', filters = {}) => {
      const words = query.normalize().toLowerCase().trim().split(/\s+/).filter(Boolean);
      const active = Object.entries(filters).filter(([, value]) => value);
      return rows.filter((row, i) => active.every(([key, value]) =>
        Array.isArray(row[key]) ? row[key].includes(value) : row[key] === value) &&
        words.every(word => texts[i].includes(word) ||
          (aliases.has(word) && texts[i].includes(aliases.get(word)))));
    };
  }
  function filter(rows, query, filters) {
    return index(rows)(query, filters);
  }
  function shortlistCSV(rows) {
    function cell(value) {
      const raw = String(value ?? '');
      const safe = /^\s*[=+@-]/.test(raw) ? "'" + raw : raw;
      return '"' + safe.replaceAll('"', '""') + '"';
    }
    const lines = [['Type', 'ID', 'Title', 'URL or repository path', 'Publisher', 'Review status']];
    for (const r of rows) {
      lines.push([r.path ? 'Task' : 'Source', r.id, r.title || r.label, r.path || r.url,
        r.publisher, r.verification_state]);
    }
    return '\uFEFF' + lines.map(line => line.map(cell).join(',')).join('\r\n') + '\r\n';
  }
  function paginate(rows, page = 0, size = 25) {
    if (!Number.isInteger(page) || page < 0 || !Number.isInteger(size) || size < 1 || size > 100) throw new Error('Invalid page');
    const pages = Math.max(1, Math.ceil(rows.length / size));
    const current = Math.min(page, pages - 1);
    return {records: rows.slice(current * size, (current + 1) * size), page: current, pages, total: rows.length};
  }
  const api = {filter, paginate, index, shortlistCSV};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DharmaLibraryCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
