# نتائج التشغيل المرجعية | Wasil reference run

هذه **نتائج تشغيل فعلية مختارة** من سجلات مراجعة دفاتر المتدرب، وليست حلولًا للتمارين أو درجات للطلاب. أُجري التشغيل محليًا على Python 3.12 باستخدام المحاكي `scripted-stand-in`، والبيانات التدريبية الاصطناعية، والدفاتر المطابقة لإصدار [اللابات المنشورة](https://github.com/almiyead-rgb/wasil-ae203-student-labs/tree/58dd18f6a040b54adfd856325845a1501ebbbcee). اكتملت اللابات الستة عشر و٢٠٦ خلايا. هذه ليست نتيجة تشغيل كامل داخل حساب Colab.

**كيف تقارن؟** شغّل اللاب من أوله، وقارن بحالة التشغيل والملفات التي يفترض أن تنتج. قارن الأرقام فقط إذا أبقيت البيانات والإعدادات كما هي. اسم الفريق، أوقات التنفيذ، وعدّ الرموز التقريبي ممكن تختلف. لا تنسخ نتائج المرجع إلى تقريرك؛ سجّل نتائج تشغيلك وسبب الفرق.

## اليوم الأول | Day 1: الإعداد والتعليمات
| Lab | Key observed output / النتيجة المشاهدة |
|---|---|
| [1.1 Tokens and cost](labs/student/D1_1_tokens_cost.ipynb) | Loaded **300** messages: Arabic 105, English 120, Arabizi 40, mixed 35. The course tokenizer counted 12 Arabic and 10 English tokens for the two activity prompts. If your run prints `APPROXIMATE`, use the 300-message count for comparison, not those token totals. |
| [1.2 Three response shapes](labs/student/D1_2_three_shapes.ipynb) | All three examples extracted `get_trip_status` with route `M1` and date `2026-11-14`. Hosted call: skipped, no key. |
| [1.3 Versioned prompts](labs/student/D1_3_prompt_versions.ipynb) | Version 2 **intentionally fails** both behaviour checks. Version 3 passes both and saves `Wasil_Day1.zip`. Keep this file for 2.4. |
| [1.4 Retries and fallback](labs/student/D1_4_retries.ipynb) | **4/4** tests passed: slow response, rate limit, fallback and no retry for bad requests. |

## اليوم الثاني | Day 2: فهم البلاغ واستخدام الأدوات
| Lab | Key observed output / النتيجة المشاهدة |
|---|---|
| [2.1 Structured extraction](labs/student/D2_1_schemas.ipynb) | **40/50 (80%)** passed first-attempt schema validation. Field accuracy among valid replies was **99%**. Reaching neither 100% nor the 95% validation target here is an expected observation, not a notebook error. |
| [2.2 Repair and fallback](labs/student/D2_2_repair_fallback.ipynb) | First try **80%** → after repair **98%**; **1** message queued for a person. |
| [2.3 Validated tool calls](labs/student/D2_3_tool_calling.ipynb) | **6/6** tests passed. Bad input and timeout examples deliberately produce controlled errors. |
| [2.4 Workflow vs. agent](labs/student/D2_4_workflow_agent.ipynb) | With default step limit **4**, the selected case took **3** model calls and created a simulated ticket. With limit **1**, it made **1** call and did not create a ticket. Saves `Wasil_Day2.zip`. |

## اليوم الثالث | Day 3: البحث والاستشهاد والامتناع
| Lab | Key observed output / النتيجة المشاهدة |
|---|---|
| [3.1 Policy chunking](labs/student/D3_1_chunking.ipynb) | Windows of 150, 300 and 600 characters yielded **314**, **163** and **120** chunks respectively with the lab's settings. The example refund-claim search found **P03.2**. |
| [3.2 Search comparison](labs/student/D3_2_search.ipynb) | The chosen hybrid search found the source in its top four for **29/30** questions. |
| [3.3 Citations](labs/student/D3_3_citations.ipynb) | **10/10** Arabic questions were answered in Arabic in the cited run. The example claim-time answer cited **P03.2** but gave the wrong duration: a valid citation ID alone does not prove the answer is right. |
| [3.4 Abstention](labs/student/D3_4_abstention.ipynb) | With default threshold **6**, the held-out split measured **11/15** abstentions on unanswerable cases and **1/15** false abstentions on answerable cases. The notebook also prints a separate full-sample summary. Saves `Wasil_Day3.zip`. |

## اليوم الرابع | Day 4: التقييم والأمان والتسليم
| Lab | Key observed output / النتيجة المشاهدة |
|---|---|
| [4.1 Evaluation set](labs/student/D4_1_eval_set.ipynb) | **42** cases. The standalone lab uses threshold **7** then **4**: **37/42 → 36/42**, with **GC-36** changing from pass to fail. Saves `Wasil_D4_A.json`. |
| [4.2 Grader calibration](labs/student/D4_2_grader.ipynb) | On **30** labelled cases, the scripted grader agreed **100%** with passage first and **40%** with answer first. This does not measure a live grader. Saves `Wasil_D4_B.json`. |
| [4.3 Safety checks](labs/student/D4_3_safety_checks.ipynb) | **0/24** risky cases missed; **1/6** harmless cases was flagged or masked. Saves `Wasil_D4_C.json`. |
| [4.4 Export and serve](labs/student/D4_4_service.ipynb) | Final team service used its saved threshold **6** and comparison **4**: **37/42 → 36/42** on the same cases. Health check passed; empty or invalid requests returned **422** as designed. Saves `Wasil_Day4.zip`. |

### فحص التسليم | Final comparison

- عند تشغيل 4.4 ارفع **ملف اليوم الثالث + ملفات الأدلة A وB وC**. ظهور `Wasil_Day4.zip` هو علامة اكتمال التجميع.
- في التشغيل الافتراضي اجتاز تقييم 4.4 **16/16** للاستخراج، و**10/10** للأدوات، و**11/16** لإجابات السياسات والامتناع. الحالات الخمس التي لم تجتز: `GC-28`، `GC-29`، `GC-30`، `GC-31`، `GC-34`. رفع العتبة أو خفضها يغيّر السلوك؛ ارجع إلى تفاصيل كل حالة في ملف فريقك `runs.jsonl`.
- **37/42 ليست درجة نجاح ولا شرط تسليم.** هي نتيجة مرجعية على مجموعة الورشة بالإعدادات الافتراضية. إذا غيّرت حالات فريقك أو قيمة العتبة أو حد الخطوات، وضّح الفرق بدل محاولة مطابقة الرقم.
