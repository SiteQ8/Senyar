# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> Senyar | سنيار

<!-- film -->
![Ten seconds of Senyar: an invented organisation rates its data and learns what applies, records what it does about the two-hour rule, then opens the report](docs/about/flow-en.gif)

Every control of Qatar’s National Information Assurance Standard in plain words. See which ones apply to you and record how far you have come.

**[Open it](https://senyar.3li.info/)** | [How it works](https://senyar.3li.info/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

This is version 2.1 of the Standard (NIA), issued by the National Cyber Security Agency (NCSA) in May 2023. Senyar runs in the browser, in Arabic and English, and comes with an MCP server.

## How to use it

1. **Rate the scope.** The confidentiality, integrity and availability ratings give the label, the aggregate level from the National Data Classification Policy, and what the Standard requires.
2. **Work through the register.** Each of the 356 controls in 26 domains has a summary in both languages, its baseline mark, any classification condition in the text and a link to its page in NCSA's PDF. Record the status, the additional controls you adopt and your evidence.
3. **Read the report.** It shows baseline progress, additional controls by domain, duties with a deadline (such as reporting critical incidents to NCSA within two hours) and the gaps in order of priority.
4. **Export.** The Statement of Applicability is an Excel file, and Arabic sheets open right to left. The report can be printed, and the assessment saved to a file and opened again.

Two more tabs sit beside the register. The crosswalk maps every control to ISO/IEC 27001:2022 clauses and Annex A controls and to NIST CSF 2.0 subcategories, and can be searched from either side. The privacy law tab lists 22 duties from Law No. 13 of 2016 (PDPPL) with their articles, fines and related NIA controls.

Everything stays in the browser. There is no server, no account and no tracking, and the assessment leaves the device only when you export it.

![The readiness report in English: scope, baseline progress and domains](media/report-en.png)

## How the requirements are worked out

The Standard (section 2.3) builds on the National Data Classification Policy:

| Highest rating | What the Standard requires |
| --- | --- |
| 0 on all three | No baseline controls; some minimal controls may apply |
| 1 | Every baseline control (marked with an asterisk in the official text) |
| 2 | Baseline, plus at least one additional control in each applicable domain, chosen by risk assessment |
| 3 or higher | Baseline, plus at least two additional controls in each applicable domain |

The aggregate level (Low, Medium, High) comes from the policy's matrix and sets the order of work. The matrix stops at C3, so C4 is read on the C3 row. Where a domain has fewer additional controls than the rule asks for, the requirement is capped at what exists (Audit and Certification has none).

## Sources

| Source | Used for |
| --- | --- |
| NIA Standard v2.1, NCSA, May 2023 | Control numbers, baseline marks, structure, page numbers |
| National Data Classification Policy v3.0, NCSA | Labels, aggregate matrix, Arabic terms |
| Law No. 13 of 2016 (PDPPL), English text published by NCSA | Duties and fines |
| PDPPL-02050217E, NCSA breach notification guideline | The 72-hour window |
| NIST CSF 2.0 (CSWP 29) | Subcategory outcomes |
| ISO/IEC 27001:2022 | Clause and control numbers and titles |

The repository does not copy NCSA's wording. The summaries, the crosswalk and the notes are our own work and are kept apart from the official text. `tools/verify_nia_source.py` rebuilds the control structure from the official PDF and compares it with `data/src/nia-structure.tsv`.

The official text has a few slips, and the tool points them out. PH 2 is printed twice, CS 1 repeats CS 7, MS 9 and MS 17 are identical, and AM 17 is missing the word "not". The About tab lists them all.

## MCP server

A read-only server with no dependencies that works offline.

```json
{
  "mcpServers": {
    "senyar": { "command": "npx", "args": ["-y", "github:SiteQ8/Senyar"] }
  }
}
```

From a clone, run `node mcp/server.mjs`.

| Tool | What it returns |
| --- | --- |
| `nia_list_domains` | The 26 domains with baseline and additional counts |
| `nia_get_control` | One control: summary, conditions, official page, mappings, PDPPL links, source notes |
| `nia_search_controls` | Controls matching words in English or Arabic, by domain or baseline mark |
| `nia_classify` | Label, aggregate level and requirement for C, I and A ratings |
| `nia_applicable_controls` | Requirements by domain and the controls that apply to a scope |
| `nia_crosswalk` | NIA to ISO/IEC 27001:2022 and NIST CSF 2.0, or the reverse |
| `nia_pdppl_obligations` | PDPPL duties by article or word |
| `nia_gap_report` | Readiness and gaps by priority for an assessment saved by the site |

Every tool takes `lang` (`en` or `ar`) and `response_format` (`markdown` or `json`).

## Assessment file

The site saves assessments as JSON, and `nia_gap_report` reads the same format:

```json
{
  "schema": "nia-assessment/1",
  "ratings": { "C": 2, "I": 1, "A": 1 },
  "domains": { "VL": { "na": true, "note": "No virtualization in scope" } },
  "controls": {
    "IM 8": { "status": "implemented", "note": "Runbook section 4" },
    "IG 5": { "adopted": true, "status": "partial" }
  }
}
```

The status is `implemented`, `partial`, `missing` or `na`.

## Work on it

```sh
npm test            # data, Arabic writing rules, core logic, XLSX, MCP protocol and site checks
npm run build       # rebuild docs/data/bundle.json from data/src
npm run preflight   # the tests plus release checks
python3 tools/verify_nia_source.py path/to/NIA_Standard_En_V2.1.pdf
```

Node 18 or later, no dependencies. `data/src` holds the source data, `docs` is the site, `mcp` the server and `test` the tests. The tests check that every summary exists in both languages and that every number is the same in both.

## The name

Senyar (سنيار) is a word from the seafaring heritage of the Arabian Gulf, still used in Qatar, for boats that set out to sea together.

## بالعربية

<div dir="rtl">

<!-- film-ar -->
![عشر ثوان من سنيار، جهة مختلقة تصنف بياناتها فتعرف ما يلزمها، وتسجل ما فعلته في مهلة الساعتين، ثم تفتح التقرير](docs/about/flow.gif)

ضوابط معيار تأمين المعلومات الوطنية في قطر كلها ملخصة بالعربية، تعرف منها ما يلزمك وتسجل أين وصلت فيه.

**[افتحها](https://senyar.3li.info/)** | [شرحها](https://senyar.3li.info/about/)
<!-- /film-ar -->

المعيار هنا هو الإصدار 2.1 الصادر عن الوكالة الوطنية للأمن السيبراني في مايو 2023، ومعه ما يقابله في ISO/IEC 27001:2022 وNIST CSF 2.0 والتزامات قانون حماية خصوصية البيانات الشخصية، ويعمل سنيار في المتصفح ومعه خادم MCP.

### كيف تستخدمه

1. صنف النطاق بحسب السرية والنزاهة والتوفر، فيظهر وسم السرية والمستوى الإجمالي وما يلزمك من الضوابط الأساسية والإضافية.
2. راجع الضوابط وعددها 356، ولكل منها ملخص بالعربية والإنجليزية وشرط انطباقه إن وجد ورابط صفحته في النص الرسمي، ثم سجل حالته ودليلك عليه.
3. اقرأ تقرير الجاهزية، وفيه الفجوات بترتيب أهميتها والالتزامات التي لها مهل محددة.
4. استخرج بيان قابلية التطبيق في ملف Excel، أو اطبع التقرير، أو احفظ التقييم في ملف لتفتحه لاحقا.

ويبقى كل ما تكتبه في متصفحك، فلا حسابات ولا تتبع، ولا يخرج التقييم من جهازك إلا إذا صدرته.

### كيف تحسب المتطلبات

يؤخذ المستوى الإجمالي من مصفوفة سياسة تصنيف البيانات الوطنية، ثم تطبق قواعد القسم 2.3 من المعيار، وهي:

- عند المستوى 0 في المحددات الثلاثة لا تلزم ضوابط أساسية
- عند المستوى 1 تلزم الضوابط الأساسية كلها
- عند المستوى 2 يضاف إليها ضابط إضافي واحد على الأقل في كل مجال منطبق
- عند المستوى 3 فأعلى يضاف إليها ضابطان إضافيان على الأقل في كل مجال منطبق

### المصادر

المعيار وسياسة التصنيف ملك للوكالة الوطنية للأمن السيبراني، ولا ينقل المستودع نصوصهما، بل يأخذ منهما أرقام الضوابط وعلامات الضوابط الأساسية وأرقام الصفحات، أما الملخصات والمقابلات والملاحظات فمن عملنا.

</div>

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The two-hour and 72-hour limits are in the chapter on incident response of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), and the classification levels are in the chapter on data protection. When a new version of the Standard comes out, a script compares it with the register control by control, and I know what to change in the book.

Senyar is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## في كتابي

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

مهلتا الساعتين و72 ساعة في فصل الاستجابة للحوادث من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/)، ودرجات التصنيف في فصل أمن البيانات، وإذا صدرت نسخة جديدة من المعيار قارنها برنامج بما عندي ضابطا ضابطا، فأعرف ما أغيره في الكتاب.

سنيار من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## Licence

The code, summaries, crosswalk and notes are released under the MIT licence. The NIA Standard belongs to NCSA. This project is not affiliated with or endorsed by NCSA. See [NOTICE.md](NOTICE.md).
