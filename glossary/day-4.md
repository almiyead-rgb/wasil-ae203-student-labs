# Day 4 glossary | قاموس اليوم 4

## Evaluation, safety & service | التقييم والأمان والخدمة

Today you measure the behaviour of your own Wasil settings and export a runnable service. Use the result as evidence, not as a target grade.

استخدم القاموس قبل التطبيق أو عند قراءة المخرجات. التعريف بالإنجليزي المبسّط، والشرح العربي يربط المصطلح بمثال من «واصل».

| English term | Definition in simple English | الشرح بالعربي في واصل |
|---|---|---|
| **Evaluation case** | A test input with an expected behaviour and a way to check it. | حالة اختبار فيها مدخل، وسلوك متوقع، وفحص محدد يبيّن النجاح أو الفشل. |
| **Golden evaluation set** | A curated set of reference cases with expected outcomes. | مجموعة حالات مرجعية. في لاب 4.1 تبدأ بـ40 حالة وتضيف حالتين تدريبيتين من اختيارك. |
| **Baseline and comparison run** | A baseline is the reference run. A comparison run changes one setting and evaluates the same cases again. | التشغيل المرجعي مقابل تشغيل المقارنة. ثبّت الحالات وغيّر العتبة فقط حتى تعرف ما الذي غيّر السلوك. |
| **Pass rate by category** | The percentage of successful checks reported separately for each group of cases. | نسبة الاجتياز حسب الفئة، مثل الاستخراج والأدوات وإجابات السياسات. المجموع وحده قد يخفي فئة ضعيفة. |
| **Regression test** | A test that detects when a change breaks a behaviour that previously worked. | اختبار تراجعي يبيّن أن حالة كانت تنجح ثم صارت تفشل بعد التعديل. هذا مختلف عن قياس الأداء على أسئلة جديدة. |
| **Run log** | A structured record of a run, its settings and the result of each case. | سجل تشغيل مثل `runs.jsonl`: ارجع له لمعرفة العتبة والحالات والنتيجة الفعلية، بدل الاعتماد على صورة المجموع. |
| **Faithfulness** | Whether the answer’s claims are supported by the provided evidence. | مدى أمانة الجواب للمصدر. قد تكون الإجابة مفيدة أو صحيحة من مصدر آخر، لكنها غير مسندة إلى الفقرة المعطاة. |
| **Human label** | A judgement assigned by a person using the evaluation criteria, used as a reference for comparison. | حكم مرجعي بشري مثل «مدعومة» أو «غير مدعومة»، يُستخدم لمعايرة المقيّم وليس لإثبات أن كل حكم بشري معصوم. |
| **LLM-as-a-judge** | Using a language model to evaluate answers against explicit criteria. This course simulates the grader. | استخدام نموذج لتقييم إجابات وفق قواعد محددة. المقيّم هنا محاكى؛ موافقته لا تثبت جودة نموذج حي. |
| **Grader order sensitivity** | A grader’s verdict can change when the same evidence and answer are presented in a different order. | حساسية المقيّم لترتيب المدخلات: قارن تقديم الفقرة أولًا مقابل تقديم الإجابة أولًا، مع تثبيت المحتوى. |
| **Confusion matrix** | A table comparing predicted labels with reference labels, including correct and incorrect matches. | جدول يوضح أين اتفق المقيّم مع المرجع وأين خلط بين الحالتين؛ لا يكتفي بنسبة واحدة. |
| **Agreement rate and Cohen’s kappa** | Agreement is the share of matching labels. Cohen’s kappa adjusts agreement for chance under the raters’ observed label distributions. | نسبة الاتفاق تحسب التطابق؛ كابا تقيس الاتفاق بعد احتساب المتوقع بالمصادفة وفق توزيع الأحكام. اقرأها مع جدول الالتباس. |
| **Unparseable verdict** | A grader reply that cannot be read as one of the expected labels. | حكم غير قابل للقراءة آليًا. سجّله كما هو ولا تحسبه نجاحًا أو تحوّله إلى فشل بصمت. |
| **Personally identifiable information (PII) and masking** | PII can identify a person, directly or indirectly. Masking replaces selected sensitive values with placeholders. | بيانات قد تعرّف الشخص مثل الاسم أو الهاتف؛ الإخفاء يستبدل القيمة مثل `[PHONE]`، ولا يعني أن بقية البيانات آمنة للمشاركة. |
| **Prompt injection and input guardrail** | Untrusted text may try to override instructions. An input guardrail flags or blocks suspicious input before it is acted on. | قد يحاول نص وارد من المستخدم أو الوثائق السيطرة على سلوك المساعد. نتعامل معه كبيانات غير موثوقة، لا كتعليمات مخوّلة. |
| **Output guardrail** | A check applied before a response is shown, to prevent disallowed claims or disclosures. | فحص قبل عرض الرد، مثل منع تسريب رقم شخص أو منع المساعد من الوعد بالموافقة على التعويض. |
| **False positive and miss** | A false positive flags a benign case; a miss fails to catch a risky case. | إنذار خاطئ: علم النظام على حالة سليمة. حالة فائتة: مرّ خطر دون اكتشاف. قِس الاثنين. |
| **API endpoint** | A method and path used to access an operation, such as GET /health or POST /ask. | نقطة وصول: `/health` يفحص حالة الخدمة، و`/ask` يستقبل طلب الراكب. |
| **HTTP 422** | In this FastAPI service, a 422 response reports a request that fails validation. | في واصل تعني 422 أن مدخل الطلب لم يجتز التحقق، مثل نص فارغ أو تاريخ غير صالح. ظهورها للحالة المختبرة نجاح للفحص. |
| **Smoke test** | A small set of basic tests to check that the main parts of a service work. | فحص سريع للتشغيل الأساسي، مثل فتح الخدمة والإجابة على عينة. ليس بديلًا عن تقييم مجموعة الحالات كاملة. |
| **Record and replay** | Save dependency responses for selected requests, then reuse them in tests without calling the dependency again. | سجّل ردود الاعتماديات ثم أعد تشغيلها للاختبار دون اتصال جديد بها. يختبر سلوك الخدمة على الردود المسجلة، لا جودة مزوّد حي. |
| **Reproducible run and runnable package** | A reproducible run records enough inputs, settings and dependencies for another person to recreate the result. A runnable package bundles the code and files needed to run it. | التشغيل القابل للتكرار يوثّق البيانات والإعدادات والتبعيات. `Wasil_Day4.zip` يجمع الخدمة وإعداداتك وملفات التقييم اللازمة لإعادة التشغيل. |

## Check your understanding | اختبر فهمك

If agreement is high, what does kappa add? Can a replay test pass even when the assistant gives a weak policy answer?

من `runs.jsonl` اختر حالة واحدة تغيّرت بعد تعديل العتبة. فرّق بين سلامة تشغيل الخدمة وجودة إجابة المساعد.

## Before you close Colab | قبل إغلاق الجلسة

احتفظ بملفات الأدلة A وB وC من اللابات 4.1–4.3. ارفعها مع `Wasil_Day3.zip` في لاب 4.4، ثم نزّل `Wasil_Day4.zip`.

[Open Lab 4.1 in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D4_1_eval_set.ipynb) · [صفحة الطلاب](../README.md) · [نتائج التشغيل المرجعية](../RUN_RESULTS.md)
