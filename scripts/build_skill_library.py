#!/usr/bin/env python3
"""Generate portable task skills and offline navigation from bundled authored data.

No network access. To refresh discovery explicitly, use collect_reference_indexes.py.
"""
import csv
import hashlib
import io
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def build():
    definitions = json.loads((ROOT / 'catalog/skill-definitions.json').read_text())['skills']
    sources = json.loads((ROOT / 'catalog/source-records.json').read_text())
    manifest = json.loads((ROOT / 'catalog/source-manifest.json').read_text())
    curated = json.loads((ROOT / 'catalog/task-reference-map.json').read_text())
    catalog = []
    for item in definitions:
        folder = ROOT / 'skills' / item['id']
        (folder / 'assets').mkdir(parents=True, exist_ok=True)
        selected = curated.get(item['id'], [])
        references = '\n'.join(f"- [{s['label']}]({s['url']}) — {s['publisher']}; {s['verification_state']}." for s in selected) or 'Start with the documents for this case. No source has been selected in advance.'
        steps = '\n'.join(f'{i}. {step}.' for i, step in enumerate(item['steps'], 1))
        text = f'''---
name: {item['id']}
description: {json.dumps(item['title'] + '. Use when ' + item['trigger'][0].lower() + item['trigger'][1:], ensure_ascii=False)}
metadata:
  version: "{item['version']}"
  license: MIT
---

# {item['title']}

## Before you start

{item['inputs']}

Confirm the location, systems, period and decision owner. Ask only for missing details that affect the decision. Redact personal data and use roles in place of names.

## Working record

Open the [blank CSV](assets/working-record.csv).

{steps}

For each finding, record the source, page or row, date, place and limits. Keep the original units and BS or AD dates alongside any conversions.

## How to check the result

**{item['acceptance']}**

Mark missing evidence UNKNOWN and unclear interpretations REVIEW_REQUIRED. If the check is incomplete, explain what still needs testing. Return the CSV with a short note separating facts from assumptions. Give each next step an owner, due date and way to verify it.

## Sources

{references}

Read the relevant passage before citing it. Check product versions and current amendments. A manual cannot establish local demand or compliance in Nepal. Ask an authorized reviewer when needed.

## Permissions

Get approval before publishing, sending messages, submitting bids, committing prices or changing production. Use approved test environments for intrusive checks. Preserve existing work and document recovery steps. Keep secrets and private records out of public repositories.
'''
        (folder / 'SKILL.md').write_text(text, encoding='utf-8')
        stream = io.StringIO(); csv.writer(stream, lineterminator='\n').writerow(item['artifact_columns'])
        (folder / 'assets/working-record.csv').write_text(stream.getvalue(), encoding='utf-8')
        catalog.append({**item, 'path': f"skills/{item['id']}/SKILL.md", 'supporting_references': selected})
    result = dict(schema_version='1.0', release='0.4.0', task_skills=len(catalog), router_skills=1,
                  unique_reference_urls=len(sources), families=sorted({s['family'] for s in catalog}), skills=catalog)
    (ROOT / 'catalog/skills.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
    for filename in ('source-records.json', 'skill-definitions.json', 'task-reference-map.json'):
        manifest.setdefault('bundled_sha256', {})[filename] = hashlib.sha256((ROOT / 'catalog' / filename).read_bytes()).hexdigest()
    (ROOT / 'catalog/source-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    payload = dict(skills=catalog, sources=sources, summary={k:v for k,v in result.items() if k != 'skills'}, provenance=manifest)
    (ROOT / 'web/library-catalog.js').write_text('"use strict";\nwindow.DHARMA_LIBRARY = ' + json.dumps(payload, ensure_ascii=False, separators=(',', ':')) + ';\n')
    lines = ['# Task skill catalog', '', 'Choose a task and open the blank CSV linked in its instructions. Each folder works on its own.', '', '| Family | Skill |', '| --- | --- |']
    for item in catalog:
        lines.append(f"| {item['family']} | [{item['title']}](../{item['path']}) |")
    (ROOT / 'docs/task-skills.md').write_text('\n'.join(lines) + '\n')
    print(json.dumps({k:v for k,v in result.items() if k != 'skills'}))

if __name__ == '__main__':
    build()
