# Day 2 glossary | قاموس اليوم 2

## Structured outputs, tools & decisions | المخرجات المهيكلة والأدوات والقرارات

A rider’s complaint is free text. Today you turn it into fields you can validate, then decide whether and how to call a tool.

استخدم القاموس قبل التطبيق أو عند قراءة المخرجات. التعريف بالإنجليزي المبسّط، والشرح العربي يربط المصطلح بمثال من «واصل».

| English term | Definition in simple English | الشرح بالعربي في واصل |
|---|---|---|
| **Structured output** | An output organized into named fields that software can read reliably. | مخرجات مهيكلة مثل المسار والتاريخ ونوع الشكوى، بدلاً من فقرة يصعب على البرنامج تحليلها. |
| **JSON** | A text format for representing data such as objects, arrays, numbers and strings. | صيغة تبادل للبيانات. قد يكون النص JSON صالحًا ومع ذلك لا يطابق الحقول المطلوبة. |
| **Schema** | A contract describing an object’s fields, types and allowed values. | مخطط يحدد ما الذي يجب أن يحتويه الرد، مثل تاريخ بصيغة مقبولة وفئة شكوى من قائمة محددة. |
| **Pydantic model** | A Python class that declares the structure of data and validates input against it. | فئة Python مثل `RiderMessage` يستخدمها اللاب لقبول أو رفض بيانات الرسالة وفق قواعد واضحة. |
| **Field extraction** | Identifying specific values in unstructured content and placing them into named fields. | تحويل «الباص ٤٠ تأخّر أمس» إلى مسار وتاريخ ونوع بلاغ، مع تفسير «أمس» بالرجوع إلى تاريخ الاستلام. |
| **Parsing vs. validation** | Parsing reads the data format. Validation checks whether the parsed data meets the rules. | التحليل يقرأ JSON، والتحقق يراجع الحقول والأنواع. نجاح الاثنين لا يعني أن المسار المستخرج هو الصحيح. |
| **Schema pass rate** | The fraction of attempted outputs that conform to the schema on the stated attempt or after repair. | نسبة الردود المطابقة للمخطط؛ اذكر هل حسبتها من المحاولة الأولى أم بعد الإصلاح. |
| **Field accuracy** | The fraction of compared field values that match the reference labels, for a stated sample or subset. | دقة القيم نفسها. إذا حسبتها على الردود السليمة فقط، صرّح بذلك حتى لا تختلط بنسبة اجتياز المخطط. |
| **Validation error** | A failure identifying where an input violated a field or schema rule. | رسالة توضح مكان الخلل؛ مثل تاريخ غير قابل للقراءة، أو حقل قيمته من نوع خاطئ. |
| **Repair loop** | A limited cycle that sends validation feedback and checks a revised output. | حلقة إصلاح: تشرح للجهة المولّدة سبب الرفض ثم تتحقق من الرد الجديد، بعدد محاولات واضح. |
| **Human review queue** | A place to hold cases that need a person because automatic handling cannot complete them safely. | قائمة انتظار للمراجعة البشرية؛ تُحال إليها حالات لم تُصلح بدل تنفيذ إجراء من بيانات غير موثوقة. |
| **Tool definition** | A description of a callable tool, including its name and the schema for its arguments. | تعريف يبيّن وظيفة الأداة وما الحقول التي تقبلها، مثل المسار والتاريخ لأداة حالة الرحلة. |
| **Function calling (tool calling)** | A mechanism in which a model requests a named function with arguments; application code validates and runs it. | النموذج يقترح الأداة والوسائط؛ التطبيق هو الذي يتحقق منها وينفّذها ثم يعيد النتيجة. |
| **Tool arguments and result** | Arguments are values sent to a tool; its result is the data or error it returns. | الوسائط ما ترسله للأداة، مثل `B40` وتاريخ الرحلة؛ والنتيجة ما تعيده، مثل مدة التأخير أو رسالة خطأ. |
| **Side effect** | A tool action that changes state, such as writing a ticket. | أثر جانبي مثل إنشاء تذكرة، بخلاف الاستعلام للقراءة. توقّف الانتظار لا يضمن أن عملية الكتابة توقفت. |
| **Fixed workflow** | A path with steps and branches specified in code before it runs. | سير عمل خطواته محددة مسبقًا، حتى لو فيها تفرعات؛ تقدر تتوقع متى يستعلم ومتى يحيل. |
| **Agent loop** | A cycle in which the system selects an action, observes the result and decides what to do next. | الوكيل يعيد اتخاذ القرار بعد نتيجة الأداة إلى أن يجيب أو يتوقف. قارنه بسير العمل على الحالات نفسها. |
| **Step limit** | The maximum number of decision turns allowed in an agent loop. | حدّ أدوار القرار في الحلقة، مو عدد التذاكر أو الأدوات بالضرورة. في واصل تغيير الحد قد يوقف المسار قبل فتح التذكرة. |
| **Checkpoint / handoff file** | A saved file that carries the project settings and evidence needed for the next stage. | ملف يسلّم تقدمك لليوم التالي حتى لو قفلت جلسة Colab. رفع ملف يوم مختلف ما يكمّل نفس المسار. |

## Check your understanding | اختبر فهمك

Can a schema-valid answer still be wrong? Who executes a tool, and what changes when the step limit is one?

قبل لاب 2.4، وضّح الفرق بين استعلام يقرأ معلومات وفتح تذكرة يغيّر حالة النظام.

## Before you close Colab | قبل إغلاق الجلسة

في آخر خلية من لاب 2.4 ارفع `Wasil_Day1.zip`، اختر حد الخطوات، ثم نزّل `Wasil_Day2.zip`.

[Open Lab 2.1 in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D2_1_schemas.ipynb) · [صفحة الطلاب](../README.md) · [نتائج التشغيل المرجعية](../RUN_RESULTS.md)
