# Dharma OS Nepal

![Dharma OS Nepal: connect technology, business and local evidence](docs/assets/banner.svg)

[![Checks](https://github.com/Aryalmilan-max/dharma-os-nepal/actions/workflows/checks.yml/badge.svg)](https://github.com/Aryalmilan-max/dharma-os-nepal/actions/workflows/checks.yml)
[![License: MIT](https://img.shields.io/badge/original_code-MIT-167564)](LICENSE)
[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-245C9B)](skills/dharma-os/scripts/nepal.py)

Dharma OS Nepal is an offline toolkit for researching technology in Nepal. Use it to review a school’s ICT needs, check a procurement requirement or trace a payment statistic back to its source.

विद्यालयमा स्मार्ट बोर्ड राख्ने योजना छ? कक्षाकोठामा बिजुली कति भरपर्दो छ, शिक्षकलाई तालिम कसले दिने र मर्मतको जिम्मा कसले लिने भन्ने कुरा टिपेर सुरु गर्नुहोस्।

## [Open the live research desk](https://aryalmilan-max.github.io/dharma-os-nepal/)

[Download 0.7.0 for offline use](https://github.com/Aryalmilan-max/dharma-os-nepal/archive/refs/tags/v0.7.0.zip) · [First contributions](https://github.com/Aryalmilan-max/dharma-os-nepal/issues?q=is%3Aopen+label%3A%22good+first+issue%22)

Open `index.html` at the top of the extracted ZIP. Search for **विद्यालय**, add a task to your brief and choose **Print or save PDF**. You can also search your own text files. The desk keeps files and selections in this tab until you leave.

[नेपाली प्रयोग विधि](docs/guide-ne.md) · [Read the guide](docs/release-0.7.md) · [Report a concern](SECURITY.md)

[![School task search and brief](docs/assets/desk.gif)](https://aryalmilan-max.github.io/dharma-os-nepal/)

## Review a school or start a study

1. [Download the ZIP](https://github.com/Aryalmilan-max/dharma-os-nepal/archive/refs/heads/main.zip), extract it and open `web/index.html`. You can work offline without an account or API key.
2. Open **Organizations**, choose a school and make a plan. In **Assessment review**, record what you checked, who will follow up and when. [See the school guide](docs/packs/school/README.md).
3. Save a draft in this browser or download JSON to reopen your work elsewhere. Export Markdown or printable HTML when you want to share the review.

For research, open **My study** and attach sources to each claim. You can keep conflicting evidence alongside the original finding. [Workbench guide](skills/dharma-os/references/nepal-tech-intelligence/workbench.md) · [Coverage and limitations](docs/coverage-and-limitations.md)

## Find a working template

Open `web/library.html` in the extracted folder. Search in English or use a Nepali term like **विद्यालय**, **मर्मत** or **खरिद**. Choose **Add to shortlist** on any task or source. Download the CSV before leaving the page. [What changed in 0.7.0](docs/release-0.7.md)

Try searching for **repair intake** to get a [device handover checklist](skills/np-shop-repair-intake/SKILL.md) and a [blank CSV](skills/np-shop-repair-intake/assets/working-record.csv).

Browse the [task catalog](docs/task-skills.md) or start with a guide for a [repair shop](docs/packs/tech-shop/README.md), [bank](docs/packs/commercial-bank/README.md) or [research project](docs/packs/researcher/README.md). To use a task with an agent, copy its entire folder, including the CSV. [Setup and source notes](docs/reference-library.md)

## Check a calculation with Python

With Python 3.10 or later, run these commands from a terminal. The scripts use the standard library.

```bash
git clone https://github.com/Aryalmilan-max/dharma-os-nepal.git
cd dharma-os-nepal
python3 scripts/library.py skills मर्मत --family shop
python3 skills/dharma-os/scripts/nepal.py find smartboard
python3 skills/dharma-os/scripts/nepal.py brief --domain D39 --locality "Banganga Municipality"
python3 skills/dharma-os/scripts/research.py search स्मार्टबोर्ड
python3 skills/dharma-os/scripts/research.py report qr-growth
```

The [QR study](docs/studies/qr-growth.md) found that the number of QR transactions rose **83.95%** between Bhadra 2082 and Bhadra 2083. One person can make many payments, so this figure cannot tell us how many people started using QR.

```bash
python3 skills/dharma-os/scripts/research.py compare NRB-qr-volume-202509 NRB-qr-volume-202609
python3 skills/dharma-os/scripts/research.py dataset --format csv
python3 skills/dharma-os/scripts/research.py cite NP-BIZ-NRB-PAYMENTS-BHADRA2083 --format bibtex
```

Inspect the [original NRB table](https://www.nrb.org.np/psd/payment-systems-indicators-of-2083-bhadra/), its units and periods, and the [selected CSV](data/payment-observations.csv). Other worked studies examine [wallet counts](docs/studies/wallet-interpretation.md), [average QR transaction amount](docs/studies/qr-ticket.md), and [what school/procurement source routes establish](docs/studies/classroom-evidence-audit.md).

## Data and privacy

The bundled data is a snapshot. Check the original publication before citing it. International links come from publisher indexes and have not been individually reviewed. [Source records](sources/provenance.json) · [Third-party notices](THIRD_PARTY_NOTICES.md)

Browser drafts stay on your device. Remove personal details before sharing exports or opening an issue. The [MIT license](LICENSE) covers original code and writing. Third-party material retains its own terms.

## Develop and contribute

```bash
python3 -m unittest discover -s tests -v
node tests/browser_core.cjs
node tests/assessment_core.cjs
node tests/library_core.cjs
python3 scripts/build_library.py
python3 scripts/build_packs.py
python3 scripts/build_assessment_example.py
python3 scripts/build_skill_library.py
```

Found a source that changed? Include the publisher, date, table or page, and the finding it affects. See [how to contribute](CONTRIBUTING.md), the [roadmap](docs/roadmap.md) and [citation details](CITATION.cff).

Node.js 20+ runs the browser tests. CI also rebuilds the generated files and checks them for differences.
