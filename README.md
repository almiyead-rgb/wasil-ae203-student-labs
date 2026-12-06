# واصل | Wasil · AE-203

**أربعة أيام، مشروع واحد.** تبني مساعدًا تجريبيًا لركاب «درب» خطوة بخطوة. ابدأ بدفتر المتدرب، واحتفظ بالملف الذي ينقلك إلى اليوم التالي.

[**Open the Wasil student portal · English**](https://almiyead-rgb.github.io/wasil-ae203-student-labs/#start)

**Optional: [Use one Colab notebook for all four days](ONE_NOTEBOOK.md).** The separate labs below are unchanged. Choose one route; the single notebook does not use daily ZIP transfers.

## ابدأ هنا | Start here

1. من جدول يومك أدناه، اضغط **Open in Colab** لفتح **نسخة المتدرب**. احفظ نسخة شخصية باستخدام **File → Save a copy in Drive**.
2. اختر بيئة **CPU**، وشغّل الخلايا من البداية. تعمل نسخة المتدرب بالمحاكي `scripted`، دون مفتاح API أو اشتراك مدفوع. تحتاج اتصالًا بالإنترنت لتشغيل Colab وتنزيل التبعيات أول مرة. **لا تضف مفتاحًا للمختبرات.**
3. قبل إغلاق الجلسة، نزّل ملف التقدم أو الأدلة المذكورة في الجدول. **حفظ الدفتر في Drive لا يحفظ ملفات الجلسة.**

إذا ما فتح رابط Colab، افتح **GitHub file**، نزّل ملف `.ipynb`، ثم ارفعه من **File → Upload notebook** في Colab. روابط **SDAIA reference** للرجوع إلى الأصل؛ استخدم نسخة المتدرب لإنجاز المشروع. استخدم بيانات التدريب فقط، ولا ترفع مفاتيح أو بيانات حقيقية.

## إذا علقت | Quick fixes

| المشكلة | وش تسوي؟ |
|---|---|
| انقطعت جلسة Colab أو اختفت الملفات | افتح نسخة المتدرب في جلسة جديدة وشغّل خلايا الإعداد من البداية. ارفع آخر ملف تقدم حفظته عند ظهور نافذة الاختيار. إذا ما نزلته قبل انقطاع الجلسة، أعد آخر لاب حفظ لإنتاجه. |
| ظهر `Expected the day … checkpoint` | اختر ملف **اليوم المطلوب**. لاب 2.4 يأخذ ملف اليوم الأول، ولاب 3.4 يأخذ ملف اليوم الثاني. تغيير اسم ZIP ما يغير اليوم المحفوظ داخله. |
| ظهر `Required: Wasil_Day3.zip and the three evidence JSON files.` | في آخر خلية من 4.4، اختر ملف اليوم الثالث وملفات A وB وC دفعة واحدة. إذا فقدت واحدًا منها، أعد لابه 4.1 أو 4.2 أو 4.3 لتحفظه مرة أخرى. |

**في نهاية كل يوم:** [كيف تسوّي Commit وتحفظ تقدمك على GitHub](SUBMISSION.md#daily-commits). **في اليوم الرابع:** [كيف ترفع المشروع كاملًا وتسلّم نسخة v1.0](SUBMISSION.md#day4-submit).

## خطة الأيام | Your four-day path

| اليوم | ماذا ستبني؟ | ماذا تحتفظ به؟ | قاموس اليوم |
|---|---|---|---|
| 1 | هوية المساعد وتعليماته واختبارها | `Wasil_Day1.zip` من **1.3**، ثم أكمل **1.4** | [Agent, prompts & reliability](glossary/day-1.md) |
| 2 | استخراج تفاصيل البلاغ واستدعاء الأدوات | ارفع ملف اليوم الأول في **2.4** ثم نزّل `Wasil_Day2.zip` | [Schemas, tools & agent loop](glossary/day-2.md) |
| 3 | البحث في السياسات والاستشهاد والامتناع | ارفع ملف اليوم الثاني في **3.4** ثم نزّل `Wasil_Day3.zip` | [RAG, citations & thresholds](glossary/day-3.md) |
| 4 | تقييم المساعد واختبار خدمته وتسليمها | في **4.4** ارفع ملف اليوم الثالث وأدلة **A وB وC** الناتجة من **4.1–4.3**، ثم نزّل `Wasil_Day4.zip` | [Evaluation, safety & service](glossary/day-4.md) |

**لمقارنة نتائجك:** افتح [نتائج التشغيل المرجعية للابات الـ16](RUN_RESULTS.md). قارن بنفس الإعدادات، ولا تنسخ الأرقام إلى تقريرك. اختلاف النتيجة بعد تغيير الحالات أو الإعدادات ممكن ومفيد إذا فسّرت سببه.

> **Quick start in English:** Open today’s student notebook, save your own copy, select a CPU runtime, and run from the first cell. Download the listed handoff file before closing Colab. The Academy notebooks are reference material; the student copies contain the cumulative project steps.

### قبل أول لاب: Colab وGitHub

هذه الفيديوهات **اختيارية**. اختَر المقطع الذي تحتاجه عند التطبيق. دفاتر واصل هي المرجع للتشغيل والتسليم؛ لا تنسخ إعدادات المزوّد أو المفاتيح من الفيديوهات.

- [شرح Google Colab للمبتدئين](https://www.youtube.com/watch?v=uAm6oQX678Q) **(عربي)**: تعرّف على الدفتر وتشغيل الخلايا قبل لاب 1.1.
- [شرح Git وGitHub بتطبيق عملي](https://www.youtube.com/watch?v=JN-_7pOscTE) **(عربي)**: افهم المستودع وفرق التعديل عن تسجيله في `Commit`. ما تحتاج GitHub Desktop لتشغيل اللابات.
- [تنزيل دفتر Colab بصيغة ‎`.ipynb`‎](https://www.youtube.com/watch?v=KXr8w6IFtkg) **(EN)**: لحفظ الدفتر نفسه، وليس ملف تقدّم المشروع.
- [رفع ملف إلى جلسة Colab](https://www.youtube.com/watch?v=M9a8ln7UwBg) **(EN)**: لتفهم الرفع قبل استعادة ملفات `Wasil_DayN.zip`. في واصل استخدم نافذة الاختيار التي تظهر من خلية الانتقال.

## Day 1 | اليوم 1
ابدأ باللاب 1.1. بعد لاب 1.3 نزّل `Wasil_Day1.zip`، ثم أكمل 1.4 قبل الانتقال لليوم الثاني.

**راجع المصطلحات:** [قاموس اليوم 1، تعريف إنجليزي وشرح عربي](glossary/day-1.md).

| Lab | Student notebook | SDAIA reference |
|---|---|---|
| 1.1 Tokens and cost | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D1_1_tokens_cost.ipynb) · [GitHub file](labs/student/D1_1_tokens_cost.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D1_1_tokens_cost.ipynb) |
| 1.2 Three API response shapes | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D1_2_three_shapes.ipynb) · [GitHub file](labs/student/D1_2_three_shapes.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D1_2_three_shapes.ipynb) |
| 1.3 Versioned prompt templates | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D1_3_prompt_versions.ipynb) · [GitHub file](labs/student/D1_3_prompt_versions.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D1_3_prompt_versions.ipynb) |
| 1.4 Retries and fallback | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D1_4_retries.ipynb) · [GitHub file](labs/student/D1_4_retries.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D1_4_retries.ipynb) |

### فيديوهات اليوم الأول

- [من طلب API إلى الرموز والتأخير · IBM Technology](https://www.youtube.com/watch?v=615-yWyS1n0&t=135s) **(EN)**: للّابات 1.1–1.2. يبدأ الرابط عند شرح الرموز؛ يشرح الفيديو زمن أول رمز لاحقًا.
- [مكوّنات التعليمات الجيدة مع أمثلة](https://www.youtube.com/watch?v=H2JzLMFOpyo) **(عربي)**: قبل لاب 1.3: فرّق بين هوية واصل، نطاقه، وكيف يرفض ما يخرج عنه.
- [إعادة المحاولة عند أخطاء API](https://www.youtube.com/watch?v=Th6q-IoueXk) **(EN · توسّع)**: بعد لاب 1.4: ركّز على الحد الأقصى للمحاولات وزيادة الانتظار. مكتبة الفيديو ليست مطلوبة في واصل.

## Day 2 | اليوم 2
في آخر خلية من 2.4 ارفع `Wasil_Day1.zip`، واختر حد خطوات الوكيل، ثم نزّل `Wasil_Day2.zip`.

**راجع المصطلحات:** [قاموس اليوم 2، تعريف إنجليزي وشرح عربي](glossary/day-2.md).

| Lab | Student notebook | SDAIA reference |
|---|---|---|
| 2.1 Structured extraction | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D2_1_schemas.ipynb) · [GitHub file](labs/student/D2_1_schemas.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D2_1_schemas.ipynb) |
| 2.2 Repair and fallback | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D2_2_repair_fallback.ipynb) · [GitHub file](labs/student/D2_2_repair_fallback.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D2_2_repair_fallback.ipynb) |
| 2.3 Calling a validated tool | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D2_3_tool_calling.ipynb) · [GitHub file](labs/student/D2_3_tool_calling.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D2_3_tool_calling.ipynb) |
| 2.4 Workflow vs. agent | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D2_4_workflow_agent.ipynb) · [GitHub file](labs/student/D2_4_workflow_agent.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D2_4_workflow_agent.ipynb) |

### فيديوهات اليوم الثاني

- [المخرجات المهيكلة واستدعاء الأدوات · Microsoft Reactor](https://www.youtube.com/watch?v=4rFVLMBwjGY) **(EN)**: للّابات 2.1–2.3: فرّق بين استخراج المسار والتاريخ وبين إرسالها إلى أداة. استخدم المحاكي في دفاتر واصل بدل مفاتيح أمثلة الفيديو.
- [الفرق بين سير عمل ثابت ووكيل](https://www.youtube.com/watch?v=zKMArW0Kk3k) **(EN)**: قبل لاب 2.4: قارن مسارًا ثابتًا بحلقة تختار الخطوة التالية ضمن حد معيّن.

## Day 3 | اليوم 3
في آخر خلية من 3.4 ارفع `Wasil_Day2.zip` واحفظ العتبة اللي اخترتها في `Wasil_Day3.zip`.

**راجع المصطلحات:** [قاموس اليوم 3، تعريف إنجليزي وشرح عربي](glossary/day-3.md).

| Lab | Student notebook | SDAIA reference |
|---|---|---|
| 3.1 Chunking policies | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D3_1_chunking.ipynb) · [GitHub file](labs/student/D3_1_chunking.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D3_1_chunking.ipynb) |
| 3.2 Search and retrieval | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D3_2_search.ipynb) · [GitHub file](labs/student/D3_2_search.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D3_2_search.ipynb) |
| 3.3 Citations | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D3_3_citations.ipynb) · [GitHub file](labs/student/D3_3_citations.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D3_3_citations.ipynb) |
| 3.4 When to abstain | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D3_4_abstention.ipynb) · [GitHub file](labs/student/D3_4_abstention.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D3_4_abstention.ipynb) |

### فيديوهات اليوم الثالث

- [مقدمة في الاسترجاع المعزّز (RAG)](https://www.youtube.com/watch?v=T4iKsOpFsKM) **(عربي)**: قبل لاب 3.1: كيف يرجع واصل إلى سياسات الأجرة والاسترداد بدل التخمين.
- [اختيار طريقة تقسيم الوثائق · Pinecone](https://www.youtube.com/watch?v=qvbMMButyAg) **(EN)**: للّابين 3.1–3.2: قارن التقسيم حسب العناوين بالنوافذ ثابتة الطول قبل قياس جودة البحث.
- [تشخيص الاستشهاد الخاطئ في RAG](https://www.youtube.com/watch?v=L8YvmYmstEw) **(EN)**: للّابين 3.3–3.4: المرجع الموجود لا يكفي إذا كان لا يسند الإجابة. جرّب في واصل متى يكون الامتناع أنسب.

## Day 4 | اليوم 4
نزّل الأدلة A وB وC من 4.1–4.3. في 4.4 ارفع الأدلة الثلاثة و`Wasil_Day3.zip` معًا. نزّل `Wasil_Day4.zip` ثم اتبع [خطوات رفع المشروع النهائي وتسليمه](SUBMISSION.md#day4-submit).

**راجع المصطلحات:** [قاموس اليوم 4، تعريف إنجليزي وشرح عربي](glossary/day-4.md).

| Lab | Student notebook | SDAIA reference |
|---|---|---|
| 4.1 Evaluation set | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D4_1_eval_set.ipynb) · [GitHub file](labs/student/D4_1_eval_set.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D4_1_eval_set.ipynb) |
| 4.2 Calibrate the grader | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D4_2_grader.ipynb) · [GitHub file](labs/student/D4_2_grader.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D4_2_grader.ipynb) |
| 4.3 Safety checks | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D4_3_safety_checks.ipynb) · [GitHub file](labs/student/D4_3_safety_checks.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D4_3_safety_checks.ipynb) |
| 4.4 Serve and export the project | [Open in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D4_4_service.ipynb) · [GitHub file](labs/student/D4_4_service.ipynb) | [Original source](https://github.com/SDAIAAcademy/ae-203/blob/ba00f32aa651c0ed76e0c929ca916b63806a404f/labs/solutions/D4_4_service.ipynb) |

### فيديوهات اليوم الرابع

- [تقييم الاسترجاع والتزام الإجابة بالمصدر](https://www.youtube.com/watch?v=7_LTU0LA374) **(EN)**: للّابين 4.1–4.2: افصل جودة استرجاع المقطع عن صحة الإجابة، وقارن حكم المقيّم بالحكم البشري. لا تحتاج إلى RAGAS لإكمال اللاب.
- [ضوابط حماية تطبيقات النماذج اللغوية · IBM Technology](https://www.youtube.com/watch?v=y8iDGA4Y650) **(EN)**: للّاب 4.3: ركّز على منع تسرب البيانات وحجب التعليمات غير الموثوقة.
- [اختبار FastAPI باستخدام TestClient](https://www.youtube.com/watch?v=u6wrTOuHwGk) **(EN)**: للّاب 4.4: اختبر ‎`/health`‎ و‎`/ask`‎، وميّز الطلب المقبول عن الطلب المرفوض.

### عند تجهيز التسليم على GitHub

- [حفظ دفتر Colab في GitHub](https://www.youtube.com/watch?v=mDMCDpMzgGs) **(EN)**: لحفظ الدفتر في مستودع فريقك. ارفع أيضًا الملفات المطلوبة للتسليم حسب تعليمات المدربة؛ الفيديو لا يغني عن حزمة اليوم الرابع.
- [كتابة Markdown لملف README · GitHub](https://www.youtube.com/watch?v=LxeclcePg-c) **(EN)**: لتوثيق فكرة مشروعك، تشغيله، والنتائج التي لاحظتها.

## Course source | المرجع
Companion for [SDAIA Academy AE-203](https://github.com/SDAIAAcademy/ae-203/tree/ba00f32aa651c0ed76e0c929ca916b63806a404f) at the pinned source revision. Official course material remains attributed to SDAIA Academy.
