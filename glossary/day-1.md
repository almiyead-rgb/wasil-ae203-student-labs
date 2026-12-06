# Day 1 glossary | قاموس اليوم 1

## Foundations, prompts & reliability | الأساسيات والتعليمات والموثوقية

Start here if this is your first AI agent course. Read **Agent**, **Tool** and **Scripted simulator** before you open Colab. Use the rest as you read the outputs of Labs 1.1–1.4.

استخدم القاموس قبل التطبيق أو عند قراءة المخرجات. التعريف بالإنجليزي المبسّط، والشرح العربي يربط المصطلح بمثال من «واصل».

| English term | Definition in simple English | الشرح بالعربي في واصل |
|---|---|---|
| **AI agent** | A system that can choose the next action toward a goal, use tools, and stop when it has enough information or reaches a limit. | الوكيل الذكي: ما يكتفي بالرد؛ قد يختار الاستعلام عن الرحلة، ثم يقرر هل يحتاج فتح تذكرة. |
| **Assistant** | A user-facing system that helps people. An assistant may use an agent, a fixed workflow, or both. | المساعد هو ما يتعامل معه الراكب. «واصل» مساعد يجمع بين الإجابة من السياسات واستخدام الأدوات في البلاغات. |
| **Tool** | A function that the application can run to read information or perform an allowed action. | أداة مثل الاستعلام عن حالة رحلة أو فتح تذكرة تجريبية؛ ليست مجرد جملة في الرد. |
| **Large language model (LLM)** | A model trained on large amounts of text to predict and generate text in context. | نموذج لغوي كبير يولّد نصًا. دفاتر المتدرب تحاكي السلوك بقواعد، لذلك لا تختبر جودة نموذج حي. |
| **Scripted simulator** | A rules-based stand-in that imitates selected model responses, including some mistakes, without a live model API. | محاكٍ تعليمي يعمل بلا مفتاح؛ أخطاؤه المقصودة تساعدك على اختبار التطبيق، لا قياس نموذج حقيقي. |
| **Prompt** | The instructions and information sent as input for a model response. | المدخل الذي يوضح المطلوب، مثل دور «واصل» ورسالة الراكب والسياق المتاح. |
| **System instructions** | Application-level instructions that define the assistant’s role, scope and constraints. | تعليمات تضبط ما يستطيع «واصل» فعله: يصرّح بهويته، ولا يعد الراكب بتعويض لا يملك اعتماده. |
| **Context window** | The maximum amount of tokenized information a model can consider in one request, including prior messages and other supplied content. | سعة السياق تُقاس بالرموز وتشمل التعليمات، وسجل الحوار، والنصوص أو الأدوات التي يرسلها التطبيق. |
| **Token** | A unit of text used by a model or tokenizer. It can be a word, part of a word, or punctuation. | وحدة عدّ ليست بالضرورة كلمة. قد تختلف للعبارة نفسها بالعربي والإنجليزي والحروف اللاتينية. |
| **Tokenizer** | A component that converts text into tokens and can convert token IDs back to text. | أداة تقسيم النص إلى رموز. لو ظهر `APPROXIMATE` في اللاب، فالعدّ تقديري وليس نتيجة الأداة الأصلية. |
| **API request and response** | A request sends an input to a defined interface; a response returns its result or an error. | الطلب يرسل بيانات للواجهة، والاستجابة قد ترجع نصًا أو استدعاء أداة أو خطأً منظمًا. |
| **Response shape** | The structure of the fields in an API response. | مكان ظهور استدعاء الأداة والوسائط وبيانات الاستخدام يختلف بين واجهات Chat Completions وResponses وMessages. |
| **Token usage and cost estimate** | The number of input and output tokens, multiplied by their separate example rates to estimate cost. | المدخلات والمخرجات لها أسعار مختلفة في المثال؛ التقدير في اللاب ليس فاتورة أو سعرًا ملزمًا. |
| **Versioned prompt template** | A reusable set of instructions with named placeholders that can be tracked and tested across versions. | قالب تعليمات بإصدارات مثل v1 وv2 وv3، حتى تعرف ما الذي تغيّر وهل بقي سلوك «واصل» المطلوب. |
| **Streaming** | Sending parts of a response as they become available instead of waiting for it to finish. | البث التدريجي: ترى بداية الرد قبل اكتماله، لذلك يختلف زمن بدايته عن زمن اكتماله. |
| **Time to first token (TTFT)** | The time from sending a request until the first output token becomes available. | المدة حتى يبدأ الرد الفعلي، بخلاف الزمن الكلي لاستلامه. |
| **Timeout** | A time limit after which the caller stops waiting for an operation. | المهلة في اللاب تخص طلبًا برمجيًا، وليست حدًا زمنيًا مفروضًا على الطالب. |
| **Bounded retry and exponential backoff** | A limited number of retry attempts, with waiting intervals that grow after repeated transient failures. | إعادة المحاولة بعدد محدد وانتظار يتزايد عند الأعطال المؤقتة، بدل تكرار الطلب بلا حد. |
| **Fallback** | A predefined alternative used when the primary path cannot complete the request. | مسار بديل عندما يفشل المسار الرئيسي، مثل استخدام بديل أو توجيه الحالة لموظف بدل التخمين. |

## Check your understanding | اختبر فهمك

Why can the same sentence have different token counts, and why should a malformed request not be retried blindly?

جرّب تشرح الفرق بين زمن أول رمز وزمن انتهاء الرد، ومتى يكون الانتقال للبديل أفضل من محاولة إضافية.

## Before you close Colab | قبل إغلاق الجلسة

بعد لاب 1.3 نزّل `Wasil_Day1.zip`. يحفظ اسم الفريق، والتعريف العربي، والتعليمات المختبرة.

[Open Lab 1.1 in Colab](https://colab.research.google.com/github/almiyead-rgb/wasil-ae203-student-labs/blob/main/labs/student/D1_1_tokens_cost.ipynb) · [صفحة الطلاب](../README.md) · [نتائج التشغيل المرجعية](../RUN_RESULTS.md)
