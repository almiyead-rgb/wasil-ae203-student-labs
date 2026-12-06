# Day 3 glossary | قاموس اليوم 3

## Retrieval, citations & abstention | الاسترجاع والاستشهاد والامتناع

Use this page while you debug why a policy answer was right, wrong, or missing. First ask whether retrieval found the evidence; then ask whether the answer used it correctly.

استخدم القاموس قبل التطبيق أو عند قراءة المخرجات. التعريف بالإنجليزي المبسّط، والشرح العربي يربط المصطلح بمثال من «واصل».

| English term | Definition in simple English | الشرح بالعربي في واصل |
|---|---|---|
| **Corpus** | The collection of documents available for search. | مجموعة الوثائق التي يبحث فيها «واصل»، مثل سياسات الأجرة والاسترداد باللغتين. |
| **Chunk** | One searchable piece of a longer document. | مقطع قابل للاسترجاع، مثل بند مستقل من سياسة الاسترداد. |
| **Chunking by section** | Splitting a document along its natural headings or sections. | تقسيم الوثيقة حسب بنودها عشان يحتفظ كل مقطع عادة بفكرة وعنوان واضحين. |
| **Fixed-size window and overlap** | A chunk with a set length; consecutive chunks can share text so information at a boundary is repeated. | نافذة نص بطول محدد، مع تداخل يحافظ على جزء من السياق عند حدود المقاطع. التداخل قد يكرر المحتوى. |
| **Arabic normalization** | Making selected spelling or character forms consistent before indexing or searching. | توحيد بعض أشكال النص العربي، مثل إزالة التشكيل عند الحاجة. ليس ترجمة، ولا يضمن أن كل الكلمات المتشابهة لها المعنى نفسه. |
| **Index** | A structure prepared from documents so a search can find candidate passages efficiently. | فهرس يجهز المقاطع للبحث؛ ليس إجابة جاهزة ولا بديلًا عن التحقق من محتواها. |
| **Lexical search (BM25)** | A search method based on matching words, with scoring that considers term rarity and document length. | بحث لفظي يعطي وزنًا للكلمات المشتركة المهمة؛ مفيد عندما يذكر الراكب كلمة دقيقة موجودة في السياسة. |
| **Embedding and dense search** | An embedding represents an item as a numeric vector. Dense search ranks items by similarity between vectors. | التمثيل المتجهي يساعد على إيجاد صياغات متقاربة رغم اختلاف الكلمات. تشابه المعنى ليس دليلًا على صحة الادعاء. |
| **Hybrid retrieval** | Retrieval that combines results from lexical and vector search. | بحث هجين يجمع نتائج البحث اللفظي والمتجهي؛ قارن أداءه بكل طريقة بدل افتراض أنه الأفضل دائمًا. |
| **Reciprocal Rank Fusion (RRF)** | A method that combines ranked lists by giving each item more credit for appearing near the top of a list. | دمج الترتيب بالمقلوب: يجمع ترتيبات الطرق المختلفة، بدل مقارنة درجات BM25 ودرجات التشابه مباشرة. |
| **Hit@k** | The share of questions whose correct source appears among the first k retrieved results. | نسبة الأسئلة التي ظهر مصدرها الصحيح ضمن أول k نتائج. يقيس الاسترجاع، لا جودة الرد النهائي. |
| **Mean Reciprocal Rank (MRR)** | The average of one divided by the rank of the first relevant result, with zero for a miss. | متوسط مقلوب رتبة أول نتيجة صحيحة؛ المرتبة الأولى أفضل من الرابعة، والسؤال بلا نتيجة صحيحة يأخذ صفرًا. |
| **Retrieval-Augmented Generation (RAG)** | A pipeline that retrieves evidence for a question and gives that evidence to the model before it answers. | توليد معزّز بالاسترجاع: يسترجع «واصل» بنود السياسة ثم يبني جوابه عليها؛ الاسترجاع وحده لا يكفي. |
| **Citation** | A pointer from an answer to the passage it relies on, such as P03.2. | مرجع يعرّف البند الذي يسند الإجابة. وجود رقم بند صحيح لا يعني أن البند يدعم العبارة المكتوبة. |
| **Grounded answer** | An answer whose factual claims are supported by the supplied evidence. | إجابة مسندة فعلًا للنص المسترجع؛ راجع الرقم أو الشرط مقابل مضمون البند، وليس الرقم المرجعي وحده. |
| **In-force vs. superseded policy** | An in-force policy applies now; a superseded one was replaced and should not support a current answer. | السياسة السارية يُستند إليها، أما النسخة المستبدلة فيمكن أن تظهر في البحث لكنها لا تصلح لحكم حالي. |
| **Abstention** | Choosing not to answer when there is not enough reliable evidence. | الامتناع: «واصل» يوضح أنه ما وجد سندًا كافيًا بدل ما يخمّن. |
| **Threshold and false abstention** | A threshold is a cutoff in a decision rule. False abstention is refusing an answerable question. | عتبة الامتناع حدّ للقرار. رفعها قد يمنع بعض الإجابات غير المدعومة، لكنه قد يزيد الامتناع عن أسئلة لها إجابة. |
| **Calibration split and held-out split** | Use the calibration split to choose settings. Keep the held-out split separate until those settings are fixed. | اختَر العتبة باستخدام عينة المعايرة، ثم قِسها على عينة الاختبار المحجوزة. لا تعدّل العتبة بعد الاطلاع عليها وتسمّيها اختبارًا مستقلًا. |

## Check your understanding | اختبر فهمك

Can a system pass a citation-ID check and still answer the wrong question? What changes when the threshold increases?

اختبر ما إذا كانت الفقرة تدعم الادعاء نفسه، ثم وضّح الفرق بين الامتناع الصحيح والامتناع الخاطئ.

## Before you close Colab | قبل إغلاق الجلسة

في آخر خلية من لاب 3.4 ارفع `Wasil_Day2.zip`، واحفظ اختيار عتبة الامتناع في `Wasil_Day3.zip`.

[Open Lab 3.1 in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D3_1_chunking.ipynb) · [صفحة الطلاب](../README.md) · [نتائج التشغيل المرجعية](../RUN_RESULTS.md)
