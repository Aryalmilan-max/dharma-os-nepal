// Translate controls without replacing input values, saved records or source documents.
(() => {
  'use strict';
  const terms = new Map(`
Open owning source|मूल स्रोत खोल्नुहोस्
Search|खोज्नुहोस्
Try smartboard, cybersecurity, शिक्षा, बजार…|स्मार्टबोर्ड, साइबर सुरक्षा, शिक्षा वा बजार खोज्नुहोस्
Search payments, QR, labour, PPMO…|भुक्तानी, QR, श्रम वा PPMO खोज्नुहोस्
Try sampling, denominator, cash flow, market…|नमुना, हर, नगद प्रवाह वा बजार खोज्नुहोस्
Replace the open study with this example? Unsaved changes will be lost.|खुला अध्ययनको ठाउँमा यो उदाहरण राख्ने? सुरक्षित नगरेका परिवर्तन मेटिनेछन्।
Remove this claim and its evidence? Any unfinished claim text will also be cleared.|दाबी र यसको प्रमाण हटाउने? अधुरो विवरण पनि मेटिन्छ।
Discard unsaved assessment changes?|सुरक्षित नगरेका परिवर्तन हटाउने?
Discard the unfinished claim?|अधुरो दाबी हटाउने?
Replace the current assessment? Unsaved findings will be lost.|अहिलेको मूल्याङ्कन बदल्ने? सुरक्षित नगरेका निष्कर्ष मेटिनेछन्।
Fix structural errors before saving.|राख्नुअघि संरचनाका त्रुटि सच्याउनुहोस्।
Study opened. Save in this browser or download JSON to keep your work.|अध्ययन खुल्यो। यही ब्राउजरमा राख्नुहोस् वा JSON डाउनलोड गर्नुहोस्।
Draft saved in this browser. Export JSON for a portable backup.|मस्यौदा राखियो। अर्को यन्त्रका लागि JSON निकाल्नुहोस्।
Save the case context before editing a finding.|निष्कर्ष सम्पादन गर्नुअघि सन्दर्भ राख्नुहोस्।
Save the finding before exporting.|निकाल्नुअघि निष्कर्ष राख्नुहोस्।
Saved browser copy removed.|सुरक्षित प्रति हटाइयो।
Saved locally. Download JSON for a portable backup.|यही यन्त्रमा राखियो। अर्को यन्त्रमा लैजान JSON डाउनलोड गर्नुहोस्।
Case changes discarded.|सन्दर्भमा गरिएका परिवर्तन रद्द भए।
Finding changes discarded.|निष्कर्षका परिवर्तन रद्द भए।
Save a case reference, locality and period above to start recording findings.|निष्कर्ष लेख्नुअघि माथि परिचय, स्थान र अवधि राख्नुहोस्।
Finish this claim or clear the form before saving the study.|अध्ययन राख्नुअघि दाबी पूरा गर्नुहोस् वा फाराम खाली गर्नुहोस्।
Assessment opened. Review the evidence before using the report.|मूल्याङ्कन खुल्यो। प्रतिवेदन प्रयोग गर्नुअघि प्रमाण जाँच्नुहोस्।
Dharma OS Nepal 0.7.0 · Offline|धर्म ओएस नेपाल ०.७.० · अफलाइन
school|विद्यालय
shop|पसल
bank|बैंक
business|व्यवसाय
research|अनुसन्धान
procurement|खरिद
engineering|इन्जिनियरिङ
national|राष्ट्रिय
local|स्थानीय
stock|मौज्दात
flow|प्रवाह
Wallet accounts|वालेट खाता
Mobile banking access|मोबाइल बैंकिङ पहुँच
Internet banking access|इन्टरनेट बैंकिङ पहुँच
ATM machines|एटीएम मेसिन
QR-based payments|क्यूआरबाट भुक्तानी
QR-based payment amount|क्यूआरबाट भुक्तानी भएको रकम
Wallet payments|वालेटबाट भुक्तानी
Wallet payment amount|वालेटबाट भुक्तानी भएको रकम
Card e-commerce|कार्डबाट अनलाइन कारोबार
Card e-commerce amount|कार्डबाट अनलाइन कारोबारको रकम
Filter|छान्नुहोस्
Research desk|अनुसन्धान कक्ष
Research workspace ←|अध्ययन कक्ष ←
Skills & sources|कार्य र स्रोत
Skills and sources|कार्य र स्रोत
Before you cite a source|स्रोत उल्लेख गर्नुअघि
Open the original document and check the date, location and version. International links come from publisher indexes and have not been individually reviewed.|मूल कागजातको मिति, स्थान र संस्करण जाँच्नुहोस्। अन्तर्राष्ट्रिय लिङ्क प्रकाशकका सूचीबाट लिइएका हुन्। प्रत्येकको छुट्टाछुट्टै समीक्षा भएको छैन।
Collection|सङ्ग्रह
Task skills|कार्यविधि
Reference URLs|स्रोतका लिङ्क
Search all words|सबै शब्द खोज्नुहोस्
Family / source kind|समूह वा स्रोतको प्रकार
Topic|विषय
Publisher|प्रकाशक
All|सबै
All topics|सबै विषय
All publishers|सबै प्रकाशक
Clear filters|सबै छनोट हटाउनुहोस्
Show selected in this collection|यस सङ्ग्रहका छानिएका सामग्री देखाउनुहोस्
Download shortlist (CSV)|छानिएको सूची डाउनलोड गर्नुहोस् (CSV)
Clear shortlist|सूची खाली गर्नुहोस्
Add to shortlist|सूचीमा थप्नुहोस्
Open blank working record (CSV)|खाली फाराम खोल्नुहोस् (CSV)
← Previous|← अघिल्लो
Next →|अर्को →
No matches. Try fewer words or clear a filter.|नतिजा भेटिएन। थोरै शब्द प्रयोग गर्नुहोस् वा छनोट हटाउनुहोस्।
Search for a task such as मर्मत or repair intake to find instructions and a blank CSV. Choose Reference URLs to look up a publication.|निर्देशन र खाली फारामका लागि मर्मत जस्ता शब्द खोज्नुहोस्। प्रकाशन खोज्न स्रोतका लिङ्क छान्नुहोस्।
Select tasks and sources to download one list. Selections last until you leave this page.|एउटै सूचीमा डाउनलोड गर्न कार्य र स्रोत छान्नुहोस्। पेज छोड्दा छनोट मेटिन्छ।
Remove all selected tasks and sources from this shortlist?|छानिएका सबै कार्य र स्रोत हटाउने?
Count rules, installation and verification limits|गणना विधि, जडान र प्रमाणीकरणका सीमा
Find your research branch|अध्ययनको विषय खोज्नुहोस्
All branches|सबै क्षेत्र
Explore this branch →|यो क्षेत्र हेर्नुहोस् →
← All domains|← सबै क्षेत्र
Build a study|अध्ययन तयार गर्नुहोस्
Research leaves|अनुसन्धानका प्रश्न
Evidence to obtain|सङ्कलन गर्नुपर्ने प्रमाण
Candidate source routes|सम्भावित स्रोत
Related worked studies|सम्बन्धित अध्ययन
source route|स्रोत
Export RIS|RIS निकाल्नुहोस्
Download payment CSV|भुक्तानीको CSV डाउनलोड गर्नुहोस्
Reproduce a growth calculation →|वृद्धि दर आफैं गणना गर्नुहोस् →
Follow the evidence →|प्रमाण हेर्नुहोस् →
Download JSON|JSON डाउनलोड गर्नुहोस्
Download Markdown|मार्कडाउन डाउनलोड गर्नुहोस्
Use as my draft|मस्यौदाका रूपमा प्रयोग गर्नुहोस्
Print / save PDF|प्रिन्ट वा PDF मा राख्नुहोस्
Limits:|सीमा
Study limitations|अध्ययनका सीमा
Next work|अबको काम
Evidence and failure mode|प्रमाण र सम्भावित त्रुटि
Avoid:|बच्नुपर्ने गल्ती
Protocol|अध्ययन विधि
Locality|स्थान
Research question|अनुसन्धानको प्रश्न
Create research plan|अध्ययन योजना बनाउनुहोस्
Load saved draft|सुरक्षित मस्यौदा खोल्नुहोस्
Forget saved draft|सुरक्षित मस्यौदा हटाउनुहोस्
Import JSON|JSON खोल्नुहोस्
Reference period|सम्बन्धित अवधि
Geographic level|भौगोलिक तह
Protocol and questions|विधि र प्रश्न
Check evidence structure|प्रमाणको संरचना जाँच्नुहोस्
Save in this browser|यही ब्राउजरमा राख्नुहोस्
Export JSON|JSON निकाल्नुहोस्
Export Markdown|मार्कडाउन निकाल्नुहोस्
Claim kind|दाबीको प्रकार
Claim ID|दाबी सङ्केत
Claim text|दाबीको विवरण
Basis claim IDs (comma separated)|आधारभूत दाबीका सङ्केत (अल्पविरामले छुट्याउनुहोस्)
Limitations|सीमा
Evidence|प्रमाण
Add evidence source|प्रमाणको स्रोत थप्नुहोस्
Cancel edit|सम्पादन रद्द गर्नुहोस्
Clear claim|दाबी खाली गर्नुहोस्
Edit|सम्पादन गर्नुहोस्
Remove|हटाउनुहोस्
Evidence source|प्रमाणको स्रोत
Source record|स्रोत विवरण
Select a source|स्रोत छान्नुहोस्
Relation|सम्बन्ध
Page / table / clause|पृष्ठ, तालिका वा दफा
Date checked (AD)|जाँच मिति (ईस्वी)
Evidence reference period|प्रमाणको अवधि
Evidence geography|प्रमाणको भौगोलिक दायरा
Remove evidence row|प्रमाण हटाउनुहोस्
selected payment observations|छानिएका भुक्तानी तथ्याङ्क
maintainer desk studies|प्रकाशित सामग्रीमा आधारित अध्ययन
research protocols|अध्ययन विधि
Download domain coverage CSV|क्षेत्रगत विवरण डाउनलोड गर्नुहोस्
Read limitations|सीमा पढ्नुहोस्
Domain|क्षेत्र
Topics|विषय
Linked studies|सम्बन्धित अध्ययन
Research state|अध्ययनको अवस्था
Scale|आकार
Organization type|संस्थाको प्रकार
Build assessment|मूल्याङ्कन बनाउनुहोस्
Review findings →|निष्कर्ष समीक्षा गर्नुहोस् →
Download assessment JSON|मूल्याङ्कन डाउनलोड गर्नुहोस् (JSON)
Context to establish|खुलाउनुपर्ने सन्दर्भ
NOT ASSESSED|मूल्याङ्कन भएको छैन
Evidence, deliverable and acceptance|प्रमाण, नतिजा र स्वीकृति
Collect:|सङ्कलन
Produce:|तयार गर्ने सामग्री
Test:|परीक्षण
Research branch →|अध्ययन क्षेत्र →
Required outputs|आवश्यक नतिजा
Limits|सीमा
Complete an organization assessment|संस्थाको मूल्याङ्कन पूरा गर्नुहोस्
Create an assessment →|मूल्याङ्कन तयार गर्नुहोस् →
Import assessment JSON|मूल्याङ्कन खोल्नुहोस् (JSON)
Load saved assessment|सुरक्षित मूल्याङ्कन खोल्नुहोस्
Forget saved copy|सुरक्षित प्रति हटाउनुहोस्
Case / organization reference|संस्था वा कामको परिचय
Reference period / calendar|अवधि वा पात्रो
Save case context|सन्दर्भ राख्नुहोस्
Cancel changes|परिवर्तन रद्द गर्नुहोस्
Save locally|यही यन्त्रमा राख्नुहोस्
Download Markdown report|मार्कडाउन प्रतिवेदन डाउनलोड गर्नुहोस्
Download printable HTML report|छाप्न मिल्ने HTML प्रतिवेदन डाउनलोड गर्नुहोस्
Edit a finding|निष्कर्ष सच्याउनुहोस्
Requirement|आवश्यकता
Action queue|गर्नुपर्ने काम
Priority|प्राथमिकता
Requirement / next action|आवश्यकता वा अर्को काम
Owner|जिम्मेवार व्यक्ति
Target|लक्ष्य
Reference or title|सन्दर्भ वा शीर्षक
Page, record or test locator|पृष्ठ, अभिलेख वा परीक्षण सङ्केत
Checked on (AD)|जाँच मिति (ईस्वी)
Source URL (optional)|स्रोतको लिङ्क (ऐच्छिक)
What the evidence establishes|प्रमाणले पुष्टि गर्ने कुरा
Remove evidence|प्रमाण हटाउनुहोस्
Acceptance:|स्वीकृति
Assessment|मूल्याङ्कन
Finding rationale|निष्कर्षको आधार
Add evidence|प्रमाण थप्नुहोस्
Save finding|निष्कर्ष राख्नुहोस्
Inspect evidence, not just topic counts|प्रमाण जाँच्नुहोस्
Measured observations|मापन गरिएका तथ्याङ्क
Source routes|स्रोतहरू
Worked studies you can inspect|अध्ययनका उदाहरण
← Worked studies|← अध्ययनका उदाहरण
Choose a method that fits the decision|उपयुक्त अध्ययन विधि छान्नुहोस्
Build a study you can review|अध्ययन तयार गर्नुहोस्
Coverage you can audit|अध्ययनले समेटेका क्षेत्र
Record not found|अभिलेख भेटिएन
Requirements for your organization|आफ्नो संस्थाका आवश्यकता
Update claim|दाबी सच्याउनुहोस्
Add claim|दाबी थप्नुहोस्
Claim added.|दाबी थपियो।
Claim updated.|दाबी सच्याइयो।
Claim removed.|दाबी हटाइयो।
Context only|सन्दर्भ मात्र
Fact — requires evidence|तथ्य — प्रमाण चाहिन्छ
Inference — requires basis|अनुमान — आधार चाहिन्छ
Hypothesis — untested|परिकल्पना — परीक्षण बाँकी
Recommendation — requires basis|सुझाव — आधार चाहिन्छ
Enter a research question and locality.|अनुसन्धानको प्रश्न र स्थान लेख्नुहोस्।
No saved draft in this browser.|यो ब्राउजरमा मस्यौदा छैन।
No saved assessment.|सुरक्षित मूल्याङ्कन छैन।
Delete the saved browser copy of this assessment?|सुरक्षित मूल्याङ्कन हटाउने?
Delete the saved browser copy of this study?|सुरक्षित अध्ययन हटाउने?
Replace the open study? Unsaved changes will be lost.|खुला अध्ययन बदल्ने? सुरक्षित नगरेका परिवर्तन मेटिनेछन्।
Replace the open assessment? Unsaved changes will be lost.|खुला मूल्याङ्कन बदल्ने? सुरक्षित नगरेका परिवर्तन मेटिनेछन्।
No structural errors detected|संरचनामा त्रुटि भेटिएन
Inspect original table|मूल तालिका हेर्नुहोस्
Research requirements only|अध्ययनका आवश्यकता मात्र
Read the record for verification limits|प्रमाणीकरणका सीमा अभिलेखमा हेर्नुहोस्
Built for careful questions about Nepal.|नेपालसम्बन्धी अध्ययनका लागि
Source snapshot dates vary · no live monitoring · human review required|स्रोतका मिति फरक छन्। प्रत्यक्ष निगरानी छैन। आफैं जाँच्नुहोस्।
Skip to research|अध्ययनमा जानुहोस्
● Offline · no API key|● अफलाइन · API कुञ्जी चाहिँदैन
`.trim().split('\n').map(pair=>pair.split('|')));
  terms.set("Search in English or selected Nepali terms. These branches define questions to investigate; they are not completed findings.","अङ्ग्रेजी वा नेपालीमा खोज्नुहोस्। यी अनुसन्धानका प्रश्न हुन्। निष्कर्षका लागि थप प्रमाण चाहिन्छ।");
  terms.set("A selected national payment sample and annotated source routes. Retain the original period, unit, geographic level and limitations.","भुक्तानीको राष्ट्रिय नमुना र स्रोत हेर्नुहोस्। अवधि, एकाइ, भूगोल र सीमा खुलाउनुहोस्।");
  terms.set("Maintainer-authored desk studies, with explicit facts, reasoning, calculations and unresolved work. These are not field trials or independent academic peer review.","प्रकाशित सामग्रीबाट गरिएका अध्ययनका तथ्य, तर्क र गणना हेर्नुहोस्। स्थलगत परीक्षण र स्वतन्त्र समीक्षा भएका छैनन्।");
  terms.set("Read the evidence requirements and the error each method helps prevent. A framework is analytical guidance, not an observed Nepal outcome.","प्रत्येक विधिको लागि चाहिने प्रमाण र गल्तीबारे पढ्नुहोस्। विधिले मात्र नतिजा प्रमाणित गर्दैन।");
  terms.set("Choose a protocol, add source-backed claims, inspect gaps, and export your work. Nothing is sent to a server. Nepali interface labels do not translate source material.","विधि छानेर प्रमाणसहित दाबी लेख्नुहोस्। अध्ययन आफ्नै यन्त्रमा रहन्छ। स्रोतको भाषा फेरिँदैन।");
  terms.set("Breadth and completed evidence are separate. This workspace makes the remaining work visible rather than treating a taxonomy as a completed thesis.","कुन विषयमा अध्ययन भएको छ र कहाँ प्रमाण जुटाउन बाँकी छ हेर्नुहोस्।");
  terms.set("This ID is not in the bundled snapshot. Return to Explore or inspect the coverage ledger.","यो अभिलेख सङ्ग्रहमा छैन। खोजी वा अध्ययनको सीमा हेर्नुहोस्।");
  terms.set("Select operating complexity and sector. Criticality and sensitive data can increase requirements at any size. These profiles are authored assessment guidance, not statutory classifications or verified audits.","संस्थाको आकार र कार्यक्षेत्र छान्नुहोस्। संवेदनशील तथ्याङ्क र अत्यावश्यक सेवाका लागि थप व्यवस्था चाहिन सक्छ। यो मूल्याङ्कनको मार्गदर्शन हो।");
  const original = new WeakMap();
  const ne = () => document.documentElement.lang === 'ne';
  const translate = s => terms.get(s) || s
    .replace(/^([0-9,]+) matching records$/, '$1 अभिलेख भेटिए')
    .replace(/^([0-9,]+) matches · showing at most 25 at a time$/, '$1 नतिजा · एक पटकमा बढीमा २५')
    .replace(/^Page (\d+) of (\d+)$/, 'पृष्ठ $1 / $2')
    .replace(/^(\d+) selected across both collections. Download before leaving this page.$/, '$1 सामग्री छानिए। पेज छोड्नुअघि डाउनलोड गर्नुहोस्।')
    .replace(/^Acceptance: /, 'स्वीकृतिको आधार — ');
  function apply() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode, parent = node.parentElement;
      if (parent.closest('script,style,textarea,pre,code,[data-en],#language,#library-language,[contenteditable]')) continue;
      const previous = original.get(node);
      if (previous && node.data === previous.rendered) {
        if (ne()) continue;
        node.data = previous.source;
        original.delete(node);
        continue;
      }
      if (!ne()) continue;
      const source = node.data, key = source.trim();
      if (!key) continue;
      const value = translate(key);
      if (value === key) continue;
      if (parent.tagName === 'OPTION' && !parent.hasAttribute('value')) parent.value = parent.value;
      const rendered = source.replace(key, () => value);
      original.set(node,{source,rendered});
      node.data = rendered;
    }
    document.querySelectorAll('[placeholder]').forEach(input=>{
      input.dataset.originalHint ??= input.placeholder;
      input.placeholder = ne() ? translate(input.dataset.originalHint) : input.dataset.originalHint;
    });
  }
  const button = document.getElementById('library-language');
  if (button) button.onclick = () => {
    document.documentElement.lang = ne() ? 'en' : 'ne';
    button.textContent = ne() ? 'English' : 'नेपाली';
    document.querySelectorAll('[data-en]').forEach(e=>e.textContent=e.dataset[document.documentElement.lang]);
  };
  window.dharmaConfirm = text => window.confirm(ne() ? translate(text) : text);
  const observer = new MutationObserver(apply);
  observer.observe(document.body,{subtree:true,childList:true});
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  apply();
})();
