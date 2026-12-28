/**
 * The proposal part of each case study, in both languages, keyed by slug.
 *
 *   need        the problem the project answers
 *   highlights  [title, text], at most three
 *   diagrams    drawings of how it works, or of what got better
 *
 * Diagram shapes (see components/Project/Diagram.jsx):
 *   { type: "bars",  improvement, title, unit, rows: [[label, before, after]], note }
 *   { type: "paths", improvement, title, lead?, paths: [{ label, tone, steps }] }
 *
 * `improvement: true` is only for something that existed and was made better,
 * and the claim must be backed by that project's `contributions`. Everything
 * else is a "how it works" drawing.
 */
export const proposals = {
  sjctanseiq: {
    en: {
      need: "Every Hajj season, service companies and consultants prepare camps in Mina and Arafat against a fixed date. Contracts, maps, pilgrim lists and handovers all have to agree with each other, for many kinds of user.",
      highlights: [
        [
          "Contracts from draft to QR code",
          "Companies sign a digital rental contract, and anyone can verify it from the printed page.",
        ],
        [
          "Work directly on the map",
          "Tents, beds and pilgrims are managed from the ArcGIS map itself, linked to the tables.",
        ],
        [
          "Statistics that open quickly",
          "The first visit downloads more than 85% less than it did.",
        ],
      ],
      diagrams: [
        {
          type: "bars",
          improvement: true,
          title: "First-visit download",
          unit: "KB",
          rows: [
            ["Statistics pages", 1630, 197],
            ["Pivot reports", 1750, 300],
            ["Camps map", 2185, 734],
          ],
          note: "Gzipped size of the first click, beyond what the app already loaded. Statistics pages show the largest page.",
        },
        {
          type: "paths",
          improvement: true,
          title: "Why the statistics pages were slow",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: [
                "Open a simple chart",
                "A small shared file sits inside Plotly's bundle",
                "All of Plotly downloads",
                "The chart appears",
              ],
            },
            {
              label: "after",
              tone: "accent",
              steps: [
                "Open a simple chart",
                "The shared file has its own small bundle",
                "The chart appears",
              ],
            },
          ],
        },
        {
          type: "paths",
          improvement: true,
          title: "One way to talk to the server",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: [
                "A page needs data",
                "Redux, React Query or Axios, depending on the page",
                "Server",
              ],
            },
            {
              label: "after",
              tone: "accent",
              steps: [
                "A page needs data",
                "One typed client: tokens, errors and downloads in one place",
                "Server",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "في كل موسم حج تجهّز شركات الخدمة والاستشاريون المخيمات في منى وعرفات قبل موعد ثابت لا يتأخر. العقود والخرائط وقوائم الحجاج ومحاضر التسليم يجب أن تتطابق، ولأنواع كثيرة من المستخدمين.",
      highlights: [
        [
          "العقد من المسودة إلى رمز QR",
          "توقّع الشركات عقد الإيجار رقميًا، ويستطيع أي شخص التحقق منه من الورقة المطبوعة.",
        ],
        [
          "العمل على الخريطة مباشرة",
          "إدارة الخيام والأسرّة والحجاج من خريطة ArcGIS نفسها، وهي مرتبطة بالجداول.",
        ],
        [
          "إحصائيات تفتح بسرعة",
          "الزيارة الأولى تحمّل أقل بأكثر من 85% مما كانت.",
        ],
      ],
      diagrams: [
        {
          type: "bars",
          improvement: true,
          title: "حجم التحميل في أول زيارة",
          unit: "KB",
          rows: [
            ["صفحات الإحصائيات", 1630, 197],
            ["التقارير المحورية", 1750, 300],
            ["خريطة المخيمات", 2185, 734],
          ],
          note: "الحجم المضغوط (gzip) لأول ضغطة، غير ما حمّله التطبيق من قبل. رقم صفحات الإحصائيات لأكبر صفحة فيها.",
        },
        {
          type: "paths",
          improvement: true,
          title: "لماذا كانت صفحات الإحصائيات بطيئة",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: [
                "افتح رسمًا بسيطًا",
                "ملف صغير مشترك موجود داخل حزمة Plotly",
                "تُحمَّل Plotly كلها",
                "يظهر الرسم",
              ],
            },
            {
              label: "after",
              tone: "accent",
              steps: [
                "افتح رسمًا بسيطًا",
                "الملف المشترك له حزمة صغيرة وحده",
                "يظهر الرسم",
              ],
            },
          ],
        },
        {
          type: "paths",
          improvement: true,
          title: "طريقة واحدة للتواصل مع الخادم",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: [
                "الصفحة تحتاج بيانات",
                "Redux أو React Query أو Axios، حسب الصفحة",
                "الخادم",
              ],
            },
            {
              label: "after",
              tone: "accent",
              steps: [
                "الصفحة تحتاج بيانات",
                "عميل واحد: الدخول والأخطاء والملفات في مكان واحد",
                "الخادم",
              ],
            },
          ],
        },
      ],
    },
  },
  nidaa: {
    en: {
      need: "Funeral prayers are announced hours ahead, so a wrong or late post matters. Staff need one place to review posts and reports, and to know who is allowed to speak for each mosque.",
      highlights: [
        [
          "One table for the whole admin",
          "Users, mosques, posts, reports and the audit log share one data table, so every page works the same way.",
        ],
        [
          "Tokens never reach the browser",
          "The app's own server keeps them, renews them and checks every write.",
        ],
        [
          "Tested as every role",
          "Each role is checked in both languages and both themes, with an accessibility pass on every page.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "What happens when someone saves",
          paths: [
            {
              label: "The request",
              tone: "accent",
              steps: [
                "The browser sends the change, with no token",
                "The app's server checks it came from the app (CSRF)",
                "It attaches the token, and renews it once if it expired",
                "Nidaa's API",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "صلاة الجنازة يُعلن عنها قبلها بساعات، فالمنشور الخاطئ أو المتأخر له أثر. يحتاج الفريق مكانًا واحدًا لمراجعة المنشورات والبلاغات، ومعرفة من يحق له التحدث باسم كل مسجد.",
      highlights: [
        [
          "جدول واحد للوحة كلها",
          "المستخدمون والمساجد والمنشورات والبلاغات وسجل العمليات على جدول واحد، فتعمل كل الصفحات بالطريقة نفسها.",
        ],
        [
          "بيانات الدخول لا تصل إلى المتصفح",
          "خادم التطبيق يحفظها ويجدّدها ويتحقق من كل عملية حفظ.",
        ],
        [
          "مختبَرة بكل الأدوار",
          "كل دور اختُبر باللغتين وبالمظهرين، مع فحص سهولة الوصول لكل صفحة.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "ماذا يحدث عند الحفظ",
          paths: [
            {
              label: "الطلب",
              tone: "accent",
              steps: [
                "المتصفح يرسل التعديل دون بيانات دخول",
                "خادم التطبيق يتأكد أنه من التطبيق نفسه (CSRF)",
                "يضيف بيانات الدخول، ويجدّدها مرة إن انتهت",
                "الـ API الخاص بنداء",
              ],
            },
          ],
        },
      ],
    },
  },
  stackverse: {
    en: {
      need: "An academy's students, groups, attendance, payments and leads all affect each other. Staff need them in one system, while students and parents need a simple place to follow the learning.",
      highlights: [
        [
          "Built solo, end to end",
          "The database, the API, the staff app and the public site.",
        ],
        [
          "Money with rules",
          "Packages, renewals, credit, refunds, discounts and private lessons in one payment engine.",
        ],
        [
          "More than 4,000 automated tests",
          "Plus browser, visual and accessibility checks that run in CI.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "A change never goes unrecorded",
          lead: ["A staff member saves", "The API checks the permission"],
          paths: [
            {
              label: "Allowed",
              tone: "accent",
              steps: [
                "The change and its audit entry are written together",
                "Both are saved, or neither is",
              ],
            },
            {
              label: "Not allowed",
              tone: "muted",
              steps: ["Refused, and nothing changes"],
            },
          ],
        },
      ],
    },
    ar: {
      need: "الطلاب والمجموعات والحضور والمدفوعات والعملاء المحتملون في الأكاديمية يؤثر بعضهم في بعض. يحتاجها الفريق في نظام واحد، ويحتاج الطلاب وأولياء الأمور مكانًا بسيطًا لمتابعة التعلّم.",
      highlights: [
        [
          "بنيته بمفردي بالكامل",
          "قاعدة البيانات والـ API وتطبيق الفريق والموقع العام.",
        ],
        [
          "حسابات لها قواعد",
          "الباقات والتجديد والرصيد والاسترداد والخصومات والدروس الخاصة في نظام دفع واحد.",
        ],
        [
          "أكثر من 4,000 اختبار آلي",
          "مع فحوص للمتصفح والشكل وسهولة الوصول تعمل في الـ CI.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "لا تعديل دون تسجيل",
          lead: ["أحد أفراد الفريق يحفظ", "الـ API يتحقق من الصلاحية"],
          paths: [
            {
              label: "مسموح",
              tone: "accent",
              steps: ["يُكتب التعديل وسجلّه معًا", "يُحفظ الاثنان أو لا يُحفظ شيء"],
            },
            {
              label: "غير مسموح",
              tone: "muted",
              steps: ["يُرفض الطلب ولا يتغيّر شيء"],
            },
          ],
        },
      ],
    },
  },
  nasal: {
    en: {
      need: "Many people want to make dua and do not know what to say, or need someone to pray for them and are too shy to ask in public. Requests sent in chats get lost, and you never know who prayed.",
      highlights: [
        [
          "Dua in both directions",
          "You pray for others, and others pray for you, through a link or without names.",
        ],
        [
          "Help finding the words",
          "Write how you feel, and it suggests a simple dua that is clearly marked as a suggestion.",
        ],
        [
          "Safety before AI",
          "Signs of self-harm are caught first, and the person sees support hotlines instead.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "From a feeling to a dua, safely",
          lead: [
            "Someone writes what is on their mind",
            "The text is checked for signs of self-harm",
          ],
          paths: [
            {
              label: "Safe",
              tone: "accent",
              steps: [
                "Check the daily limit",
                "Gemini suggests a dua",
                "They edit it and keep it",
              ],
            },
            {
              label: "At risk",
              tone: "muted",
              steps: [
                "Support hotlines appear",
                "The text is not sent to the AI",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "كثيرون يريدون الدعاء ولا يعرفون ماذا يقولون، أو يحتاجون من يدعو لهم ويخجلون من الطلب علنًا. والطلبات في المحادثات تضيع، ولا تعرف من دعا لك.",
      highlights: [
        [
          "الدعاء في الاتجاهين",
          "تدعو لغيرك ويدعو لك غيرك، برابط لأحبابك أو من غير أسماء.",
        ],
        [
          "مساعدة في إيجاد الكلمات",
          "اكتب ما تشعر به، فيقترح عليك دعاءً بسيطًا مكتوبًا عليه بوضوح أنه اقتراح.",
        ],
        [
          "الأمان قبل الذكاء الاصطناعي",
          "أي علامة على إيذاء النفس تُلتقط أولًا، وتظهر أرقام خطوط الدعم بدلًا من ذلك.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "من الشعور إلى الدعاء بأمان",
          lead: [
            "يكتب الشخص ما في قلبه",
            "يُفحص النص بحثًا عن علامات إيذاء النفس",
          ],
          paths: [
            {
              label: "آمن",
              tone: "accent",
              steps: [
                "التحقق من الحد اليومي",
                "Gemini يقترح دعاءً",
                "يعدّله ويحتفظ به",
              ],
            },
            {
              label: "في خطر",
              tone: "muted",
              steps: [
                "تظهر أرقام خطوط الدعم",
                "لا يُرسل النص إلى الذكاء الاصطناعي",
              ],
            },
          ],
        },
      ],
    },
  },
  "qurrat-ayni": {
    en: {
      need: "Donors, imams, contractors and administrators work on the same mosques and speak three languages. When something needs an answer, it cannot wait for someone to refresh the page.",
      highlights: [
        [
          "Support that answers live",
          "A chat for users and a board for the support team, on the same live conversations.",
        ],
        [
          "Notifications that survive a bad connection",
          "If the live channel drops, the app keeps asking for updates until it returns.",
        ],
        [
          "Three languages in one field",
          "Saving one language never wipes the others.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "How a message always arrives",
          lead: ["A new message is sent"],
          paths: [
            {
              label: "Connected",
              tone: "accent",
              steps: [
                "The live channel (SignalR) pushes it",
                "It appears at once",
              ],
            },
            {
              label: "Connection lost",
              tone: "muted",
              steps: [
                "The app checks for updates on a timer",
                "It appears at the next check",
                "The live channel reconnects",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "المتبرعون والأئمة والمقاولون والإداريون يعملون على المساجد نفسها وبثلاث لغات. وعندما يحتاج أمر إلى رد، لا يمكن أن ينتظر حتى يحدّث أحدهم الصفحة.",
      highlights: [
        [
          "دعم يرد مباشرة",
          "محادثة للمستخدمين ولوحة لفريق الدعم على المحادثات المباشرة نفسها.",
        ],
        [
          "إشعارات تتحمّل ضعف الاتصال",
          "إذا انقطعت القناة المباشرة، يظل التطبيق يسأل عن الجديد حتى تعود.",
        ],
        ["ثلاث لغات في حقل واحد", "حفظ لغة لا يمسح اللغات الأخرى أبدًا."],
      ],
      diagrams: [
        {
          type: "paths",
          title: "كيف تصل الرسالة دائمًا",
          lead: ["تُرسل رسالة جديدة"],
          paths: [
            {
              label: "متصل",
              tone: "accent",
              steps: ["القناة المباشرة (SignalR) ترسلها", "تظهر فورًا"],
            },
            {
              label: "انقطع الاتصال",
              tone: "muted",
              steps: [
                "التطبيق يسأل عن الجديد كل فترة",
                "تظهر في المرة التالية",
                "تعود القناة المباشرة",
              ],
            },
          ],
        },
      ],
    },
  },
  veraya: {
    en: {
      need: "Small Egyptian brands sell through Instagram messages. The same questions repeat all day, one order is scattered over many messages, and a brand that looks polished feels improvised the moment someone tries to buy.",
      highlights: [
        [
          "See your store before you decide",
          "A free 14-day trial with the brand's own products in it, not an empty template.",
        ],
        [
          "One system, many separate stores",
          "Every store has its own data and look on one codebase, so each new design helps the next client.",
        ],
        [
          "A look the owner approves",
          "Colours come from the logo on a live moodboard, and the owner approves it before launch.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "What changes for the brand owner",
          paths: [
            {
              label: "Selling in messages",
              tone: "muted",
              steps: [
                "“How much?”",
                "“Is M available?”",
                "“Shipping to Alexandria?”",
                "The address comes in another message",
                "The owner writes the order down",
              ],
            },
            {
              label: "Selling on VERAYA",
              tone: "accent",
              steps: [
                "The customer picks a size and sees the shipping price",
                "They order, and pay on delivery",
                "One complete order on the owner's phone",
              ],
            },
          ],
        },
        {
          type: "paths",
          title: "From first message to launch",
          paths: [
            {
              label: "The journey",
              tone: "accent",
              steps: [
                "Say hi on WhatsApp",
                "Try your store for 14 days",
                "Agree the look on a moodboard",
                "Choose a plan",
                "Launch on your domain",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "البراندات المصرية الصغيرة تبيع عبر رسائل إنستجرام. الأسئلة نفسها تتكرر طوال اليوم، والأوردر الواحد موزّع على رسائل كثيرة، والبراند الأنيق يبدو مرتجلًا لحظة الشراء.",
      highlights: [
        [
          "شوف متجرك قبل ما تقرر",
          "تجربة مجانية 14 يومًا بمنتجات البراند نفسه، لا قالب فارغ.",
        ],
        [
          "نظام واحد ومتاجر منفصلة",
          "لكل متجر بياناته وشكله على كود واحد، فكل تصميم جديد يفيد العميل التالي.",
        ],
        [
          "شكل يوافق عليه صاحبه",
          "الألوان تأتي من اللوجو على لوحة حيّة (moodboard)، ويوافق عليها صاحب البراند قبل الإطلاق.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "ماذا يتغيّر لصاحب البراند",
          paths: [
            {
              label: "البيع في الرسائل",
              tone: "muted",
              steps: [
                "«بكام؟»",
                "«متاح M؟»",
                "«الشحن لإسكندرية بكام؟»",
                "العنوان في رسالة أخرى",
                "صاحب البراند يكتب الأوردر بنفسه",
              ],
            },
            {
              label: "البيع على VERAYA",
              tone: "accent",
              steps: [
                "العميل يختار المقاس ويرى سعر الشحن",
                "يطلب ويدفع عند الاستلام",
                "أوردر واحد كامل على هاتف صاحب البراند",
              ],
            },
          ],
        },
        {
          type: "paths",
          title: "من أول رسالة إلى الإطلاق",
          paths: [
            {
              label: "الرحلة",
              tone: "accent",
              steps: [
                "رسالة على واتساب",
                "تجربة متجرك 14 يومًا",
                "الاتفاق على الشكل",
                "اختيار الباقة",
                "الإطلاق على الدومين الخاص بك",
              ],
            },
          ],
        },
      ],
    },
  },
  "horizon-academy": {
    en: {
      need: "The academy runs live lectures on Google Meet, so the platform has to know who really attended. Staff also need to be sure a course is complete before learners can see it.",
      highlights: [
        [
          "Attendance from Google Meet",
          "Synced from the lecture, with manual marking and a way to match unknown participants.",
        ],
        [
          "Fair exams",
          "The clock follows the server, not the learner's device.",
        ],
        [
          "Nothing half-ready goes live",
          "Publishing rules and date checks stop incomplete programs.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          improvement: true,
          title: "Searching for a course",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: [
                "Type a word",
                "The browser searches the courses it has loaded",
              ],
            },
            {
              label: "after",
              tone: "accent",
              steps: [
                "Type a word",
                "The server searches every course",
                "Only the matches are sent",
              ],
            },
          ],
        },
        {
          type: "paths",
          improvement: true,
          title: "The exam clock",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: [
                "The timer reads the device's clock",
                "A wrong clock means a wrong time",
              ],
            },
            {
              label: "after",
              tone: "accent",
              steps: [
                "The timer reads the server's time",
                "The same time for every learner",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "محاضرات الأكاديمية المباشرة على Google Meet، فعلى المنصة أن تعرف من حضر فعلًا. ويحتاج الفريق أيضًا أن يتأكد من اكتمال البرنامج قبل أن يراه المتعلمون.",
      highlights: [
        [
          "الحضور من Google Meet",
          "مزامنة من المحاضرة، مع تسجيل يدوي وربط المشاركين غير المعروفين.",
        ],
        ["اختبارات عادلة", "الوقت من الخادم، لا من جهاز المتعلم."],
        [
          "لا ينشر شيء ناقص",
          "قواعد النشر وفحص التواريخ تمنع البرامج غير المكتملة.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          improvement: true,
          title: "البحث عن دورة",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: ["اكتب كلمة", "المتصفح يبحث في الدورات التي حمّلها"],
            },
            {
              label: "after",
              tone: "accent",
              steps: [
                "اكتب كلمة",
                "الخادم يبحث في كل الدورات",
                "تصل النتائج المطابقة فقط",
              ],
            },
          ],
        },
        {
          type: "paths",
          improvement: true,
          title: "وقت الاختبار",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: ["المؤقت يقرأ ساعة الجهاز", "ساعة خاطئة تعني وقتًا خاطئًا"],
            },
            {
              label: "after",
              tone: "accent",
              steps: ["المؤقت يقرأ وقت الخادم", "الوقت نفسه لكل المتعلمين"],
            },
          ],
        },
      ],
    },
  },
  "help-plus": {
    en: {
      need: "A merchant with several branches has staff, services, appointments and customer opinions in different places. They need to see how each branch is doing, and to answer customers.",
      highlights: [
        [
          "Ratings you can act on",
          "Monthly reviews, distribution and trend, with replies on the same page.",
        ],
        [
          "Departments and staff",
          "Table and card views, filters, working hours and appointment figures.",
        ],
        [
          "Shared parts across the app",
          "One delete dialog used in about 15 modules, and one searchable list.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          improvement: true,
          title: "Choosing from a long list",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: ["Open the list", "Scroll through every name", "Choose"],
            },
            {
              label: "after",
              tone: "accent",
              steps: ["Type a few letters", "Choose"],
            },
          ],
        },
      ],
    },
    ar: {
      need: "التاجر الذي لديه عدة فروع تتوزع عنده بيانات الموظفين والخدمات والمواعيد وآراء العملاء. يحتاج أن يرى أداء كل فرع وأن يرد على عملائه.",
      highlights: [
        [
          "تقييمات تساعد على القرار",
          "التقييمات الشهرية وتوزيعها واتجاهها، مع الرد في الصفحة نفسها.",
        ],
        [
          "الأقسام والموظفون",
          "عرض جدول وبطاقات وفلاتر وساعات عمل وأرقام المواعيد.",
        ],
        [
          "أجزاء مشتركة في التطبيق كله",
          "نافذة حذف واحدة في نحو 15 وحدة، وقائمة بحث واحدة.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          improvement: true,
          title: "الاختيار من قائمة طويلة",
          paths: [
            {
              label: "before",
              tone: "muted",
              steps: ["افتح القائمة", "مرّ على كل الأسماء", "اختر"],
            },
            {
              label: "after",
              tone: "accent",
              steps: ["اكتب بعض الأحرف", "اختر"],
            },
          ],
        },
      ],
    },
  },
  mathil: {
    en: {
      need: "Saudi businesses answer to several regulators, each with its own rules and penalties. Following all of them by hand is hard, and a missed rule becomes a violation.",
      highlights: [
        [
          "A question bank per regulator",
          "Labour, commerce, municipal affairs, data protection, and zakat and income.",
        ],
        [
          "Penalties that follow the rules",
          "They escalate when the same violation is repeated.",
        ],
        [
          "A report ready to share",
          "A branded PDF made from the company's live figures.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "From questions to a plan",
          paths: [
            {
              label: "The company",
              tone: "accent",
              steps: [
                "Answers a regulator's questions",
                "Sees its violations and penalties",
                "Follows a corrective plan",
                "Exports the PDF report",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "تخضع المنشآت السعودية لعدة جهات رقابية، لكل منها قواعدها وغراماتها. ومتابعتها كلها يدويًا صعبة، والقاعدة الفائتة تصبح مخالفة.",
      highlights: [
        [
          "بنك أسئلة لكل جهة",
          "العمل والتجارة والشؤون البلدية وحماية البيانات والزكاة والدخل.",
        ],
        ["غرامات تتبع القواعد", "تتصاعد عند تكرار المخالفة نفسها."],
        [
          "تقرير جاهز للمشاركة",
          "ملف PDF بهوية المنصة من بيانات الشركة الفعلية.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "من الأسئلة إلى الخطة",
          paths: [
            {
              label: "الشركة",
              tone: "accent",
              steps: [
                "تجيب عن أسئلة الجهة",
                "ترى مخالفاتها وغراماتها",
                "تتبع خطة تصحيح",
                "تصدّر تقرير PDF",
              ],
            },
          ],
        },
      ],
    },
  },
  "odoo-erp-client": {
    en: {
      need: "Odoo covers the whole company. This client gives staff one Arabic interface for all of it, without a developer building each screen by hand.",
      highlights: [
        [
          "A complete Help Desk",
          "Tickets, customers, teams and activities, built on the shared screen engine.",
        ],
        [
          "You can see where a ticket stands",
          "A stage stepper, stage colours and a kanban board.",
        ],
        [
          "Colours that survive renaming",
          "They follow a stage's position in the pipeline, not its editable name.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "How a screen is made",
          paths: [
            {
              label: "Server-driven",
              tone: "accent",
              steps: [
                "Odoo describes the stages, fields and buttons",
                "The app's server fetches it with a protected token",
                "One engine draws the list, the board and the details",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "يغطي Odoo الشركة كلها. تمنح هذه الواجهة الموظفين مكانًا عربيًا واحدًا لذلك، دون أن يبني مطوّر كل شاشة يدويًا.",
      highlights: [
        [
          "مكتب مساعدة كامل",
          "التذاكر والعملاء والفرق والأنشطة على محرك الشاشات المشترك.",
        ],
        ["تعرف أين وصلت التذكرة", "شريط مراحل وألوان لكل مرحلة ولوحة kanban."],
        [
          "ألوان لا تتأثر بتغيير الاسم",
          "تتبع ترتيب المرحلة، لا اسمها القابل للتعديل.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "كيف تُصنع الشاشة",
          paths: [
            {
              label: "يقودها الخادم",
              tone: "accent",
              steps: [
                "Odoo يصف المراحل والحقول والأزرار",
                "خادم التطبيق يجلبها ببيانات دخول محمية",
                "محرك واحد يرسم القائمة واللوحة والتفاصيل",
              ],
            },
          ],
        },
      ],
    },
  },
  "multi-vendor-storefront": {
    en: {
      need: "A store that sells for many vendors needs its whole shopping flow designed and tested early, but the backend often comes last.",
      highlights: [
        [
          "Works before the backend exists",
          "The full journey can be demonstrated on in-memory data.",
        ],
        [
          "Checkout that remembers you",
          "The steps live in the URL, and a saved draft survives a reload.",
        ],
        [
          "Payments that never touch card data",
          "The server gives the final answer on every payment.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "Swapping the data without touching the screens",
          lead: ["The shop's screens", "One agreed interface"],
          paths: [
            { label: "Today", tone: "accent", steps: ["Demo data in memory"] },
            { label: "Later", tone: "muted", steps: ["The real API"] },
          ],
        },
      ],
    },
    ar: {
      need: "المتجر الذي يبيع لعدة بائعين يحتاج تصميم رحلة الشراء كاملة واختبارها مبكرًا، بينما يأتي الـ back end غالبًا في النهاية.",
      highlights: [
        [
          "يعمل قبل وجود الـ back end",
          "يمكن عرض الرحلة كاملة على بيانات تجريبية.",
        ],
        [
          "دفع يتذكّرك",
          "الخطوات محفوظة في الرابط، والمسودة تبقى بعد إعادة التحميل.",
        ],
        ["لا يلمس بيانات البطاقة", "الخادم هو من يحسم نتيجة كل عملية دفع."],
      ],
      diagrams: [
        {
          type: "paths",
          title: "تبديل البيانات دون لمس الشاشات",
          lead: ["شاشات المتجر", "واجهة واحدة متفق عليها"],
          paths: [
            {
              label: "اليوم",
              tone: "accent",
              steps: ["بيانات تجريبية في الذاكرة"],
            },
            { label: "لاحقًا", tone: "muted", steps: ["الـ API الحقيقي"] },
          ],
        },
      ],
    },
  },
  "streak-it": {
    en: {
      need: "Most habit trackers trust a tap, and punish you for days you never planned. A habit is easier to keep when it has proof, a fair schedule and a friend watching.",
      highlights: [
        [
          "Proof for every check-in",
          "A tap or a photo, with a gallery and a 30-day heatmap.",
        ],
        [
          "Streaks that respect your schedule",
          "Only the days you planned are counted.",
        ],
        [
          "Better together",
          "Shared streaks move only when every member checks in.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "A three-times-a-week habit",
          paths: [
            {
              label: "Streak kept",
              tone: "accent",
              steps: [
                "Monday: done",
                "Tuesday: not planned, skipped",
                "Wednesday: done",
                "The streak is 2",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "أغلب تطبيقات العادات تصدّق ضغطة زر، وتعاقبك على أيام لم تخطط لها. الالتزام أسهل عندما يكون له إثبات وجدول عادل وصديق يتابعك.",
      highlights: [
        ["إثبات لكل يوم", "ضغطة أو صورة، مع معرض صور وخريطة نشاط لـ 30 يومًا."],
        ["سلسلة تحترم جدولك", "تُحسب الأيام التي خططت لها فقط."],
        ["معًا أفضل", "السلسلة المشتركة لا تتقدم إلا عندما يسجّل الجميع."],
      ],
      diagrams: [
        {
          type: "paths",
          title: "عادة ثلاث مرات في الأسبوع",
          paths: [
            {
              label: "السلسلة مستمرة",
              tone: "accent",
              steps: [
                "الاثنين: تم",
                "الثلاثاء: غير مخطط، لا يُحسب",
                "الأربعاء: تم",
                "السلسلة 2",
              ],
            },
          ],
        },
      ],
    },
  },
  "fresh-cart": {
    en: {
      need: "A shopper moves between products, wishlist and cart all the time, and expects every screen to agree after each click.",
      highlights: [
        [
          "The full journey",
          "Sign-up, browsing, wishlist, cart and a protected checkout.",
        ],
        [
          "Screens that stay in step",
          "Every change refreshes the saved data behind the other pages.",
        ],
        [
          "Failures that explain themselves",
          "Offline detection and clear messages.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "Adding a product",
          paths: [
            {
              label: "One click",
              tone: "accent",
              steps: [
                "Add to cart",
                "The server confirms",
                "The saved cart is refreshed",
                "Every page shows the same cart",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "ينتقل المتسوق طوال الوقت بين المنتجات والمفضلة والسلة، ويتوقع أن تتفق كل الشاشات بعد كل ضغطة.",
      highlights: [
        ["الرحلة كاملة", "التسجيل والتصفح والمفضلة والسلة وصفحة دفع محمية."],
        [
          "شاشات متوافقة دائمًا",
          "كل تغيير يحدّث البيانات المحفوظة خلف باقي الصفحات.",
        ],
        ["أخطاء تشرح نفسها", "اكتشاف انقطاع الاتصال ورسائل واضحة."],
      ],
      diagrams: [
        {
          type: "paths",
          title: "إضافة منتج",
          paths: [
            {
              label: "ضغطة واحدة",
              tone: "accent",
              steps: [
                "أضف إلى السلة",
                "الخادم يؤكد",
                "تتحدّث السلة المحفوظة",
                "كل الصفحات تعرض السلة نفسها",
              ],
            },
          ],
        },
      ],
    },
  },
  "job-search-api": {
    en: {
      need: "A job board has three sides with different rights: candidates, companies and administrators. The API has to keep each one inside its own limits.",
      highlights: [
        ["The whole hiring flow", "From sign-up to an accepted application."],
        [
          "Accounts done carefully",
          "Refresh tokens, Google sign-in and email codes that expire.",
        ],
        [
          "Reports HR can open",
          "An Excel file of a company's applications for a given day.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "From sign-up to an answer",
          paths: [
            {
              label: "Candidate",
              tone: "accent",
              steps: [
                "Sign up and confirm by email code",
                "Search and filter jobs",
                "Apply",
              ],
            },
            {
              label: "Company",
              tone: "accent",
              steps: [
                "Posts a job",
                "HR accepts or rejects",
                "Exports the day to Excel",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "لمنصة الوظائف ثلاثة أطراف بصلاحيات مختلفة: المتقدمون والشركات والمشرفون. وعلى الـ API أن يُبقي كل طرف داخل حدوده.",
      highlights: [
        ["رحلة التوظيف كاملة", "من التسجيل إلى قبول الطلب."],
        [
          "حسابات مبنية بعناية",
          "تجديد الدخول والدخول بـ Google ورموز بريد تنتهي صلاحيتها.",
        ],
        ["تقارير يفتحها فريق HR", "ملف Excel بطلبات الشركة في يوم محدد."],
      ],
      diagrams: [
        {
          type: "paths",
          title: "من التسجيل إلى الرد",
          paths: [
            {
              label: "المتقدم",
              tone: "accent",
              steps: ["يسجّل ويؤكد برمز البريد", "يبحث ويصفّي الوظائف", "يتقدم"],
            },
            {
              label: "الشركة",
              tone: "accent",
              steps: ["تنشر وظيفة", "يقبل HR أو يرفض", "تصدّر اليوم إلى Excel"],
            },
          ],
        },
      ],
    },
  },
  "askly-api": {
    en: {
      need: "Anonymous messages are fun until someone abuses them. The API lets people write freely while giving the receiver a way to report, and an admin a way to act.",
      highlights: [
        [
          "Anonymous to send, private to read",
          "Anyone can write, and only the owner sees the inbox.",
        ],
        [
          "Reports that lead somewhere",
          "Admins review each report and resolve it.",
        ],
        [
          "Personal data protected",
          "Phone numbers are encrypted and deleted accounts stay hidden.",
        ],
      ],
      diagrams: [
        {
          type: "paths",
          title: "The life of a message",
          lead: [
            "Someone sends a message without a name",
            "It reaches the owner's inbox",
          ],
          paths: [
            {
              label: "Fine",
              tone: "accent",
              steps: ["Read it, keep it or delete it"],
            },
            {
              label: "Abusive",
              tone: "muted",
              steps: [
                "The owner reports it",
                "An admin reviews and resolves it",
              ],
            },
          ],
        },
      ],
    },
    ar: {
      need: "الرسائل المجهولة ممتعة إلى أن يسيء أحدهم استخدامها. يتيح الـ API الكتابة بحرية، ويعطي المستلم طريقة للإبلاغ والمشرف طريقة للتصرف.",
      highlights: [
        [
          "مجهول للمرسل وخاص بالمستلم",
          "أي شخص يكتب، وصاحب الحساب وحده يرى الرسائل.",
        ],
        ["بلاغات لها نتيجة", "يراجع المشرفون كل بلاغ ويغلقونه."],
        ["بيانات شخصية محمية", "أرقام الهواتف مشفّرة والحسابات المحذوفة مخفية."],
      ],
      diagrams: [
        {
          type: "paths",
          title: "رحلة الرسالة",
          lead: ["يرسل شخص رسالة دون اسم", "تصل إلى صندوق صاحب الحساب"],
          paths: [
            {
              label: "عادية",
              tone: "accent",
              steps: ["يقرؤها أو يحتفظ بها أو يحذفها"],
            },
            {
              label: "مسيئة",
              tone: "muted",
              steps: ["صاحب الحساب يبلّغ عنها", "المشرف يراجعها ويحسمها"],
            },
          ],
        },
      ],
    },
  },
  blooming: {
    en: {
      need: "A florist sells with pictures, so the site has to stay out of the way of the flowers.",
      highlights: [
        ["Pictures first", "Large images and very little around them."],
        ["No framework", "Plain static files, written by hand."],
      ],
    },
    ar: {
      need: "محل الزهور يبيع بالصورة، فعلى الموقع ألا يزاحم الزهور.",
      highlights: [
        ["الصورة أولًا", "صور كبيرة ومساحة هادئة حولها."],
        ["دون أي إطار عمل", "ملفات ثابتة مكتوبة يدويًا."],
      ],
    },
  },
  "solar-company": {
    en: {
      need: "People compare solar companies before they call, so services and contact have to be easy to find on a phone.",
      highlights: [
        ["Clear pages", "Services, products and contact, one step away."],
        ["A form that checks itself", "Mistakes are caught before sending."],
      ],
    },
    ar: {
      need: "يقارن الناس شركات الطاقة الشمسية قبل الاتصال، فيجب أن تكون الخدمات وبيانات التواصل سهلة الوصول من الهاتف.",
      highlights: [
        ["صفحات واضحة", "الخدمات والمنتجات والتواصل على بعد خطوة."],
        ["نموذج يراجع نفسه", "تظهر الأخطاء قبل الإرسال."],
      ],
    },
  },
  games: {
    en: {
      need: "A long list of games is hard to browse without groups and a quick look at each title.",
      highlights: [
        ["Live data", "Games come from a public API, by category."],
        [
          "Hand-written navigation",
          "List and detail views with no framework or router.",
        ],
      ],
    },
    ar: {
      need: "يصعب تصفح قائمة ألعاب طويلة دون تصنيف ونظرة سريعة على كل لعبة.",
      highlights: [
        ["بيانات حية", "الألعاب من API عام وحسب التصنيف."],
        ["تنقّل مكتوب يدويًا", "القائمة والتفاصيل دون إطار عمل."],
      ],
    },
  },
  "say-simon": {
    en: {
      need: "A small game is a good test of timing, state and input working together.",
      highlights: [
        ["It grows with you", "The sequence gets one step longer each round."],
        ["Lights and sound", "Playback timed by hand in plain JavaScript."],
      ],
    },
    ar: {
      need: "اللعبة الصغيرة اختبار جيد لعمل التوقيت والحالة وإدخال اللاعب معًا.",
      highlights: [
        ["تكبر معك", "يزيد التسلسل خطوة في كل جولة."],
        ["ضوء وصوت", "توقيت مضبوط يدويًا بـ JavaScript."],
      ],
    },
  },
  vivadecor: {
    en: {
      need: "An interior studio is judged on its projects, so visitors should move between them easily.",
      highlights: [
        ["A gallery that leads", "Projects are the centre of the site."],
        ["Smooth sections", "Transitions built with jQuery."],
      ],
    },
    ar: {
      need: "يُحكم على استوديو التصميم الداخلي من مشاريعه، فيجب أن يتنقل الزائر بينها بسهولة.",
      highlights: [
        ["المعرض في المقدمة", "المشاريع هي محور الموقع."],
        ["انتقالات ناعمة", "مبنية بـ jQuery."],
      ],
    },
  },
  yummy: {
    en: {
      need: "People look for a recipe in different ways: by name, by ingredient, or by where it comes from.",
      highlights: [
        ["Four ways to search", "Name, ingredient, category and area."],
        [
          "Everything on one page",
          "Description and instructions for each dish.",
        ],
      ],
    },
    ar: {
      need: "يبحث الناس عن الوصفة بطرق مختلفة: بالاسم أو بالمكوّن أو ببلدها.",
      highlights: [
        ["أربع طرق للبحث", "الاسم والمكوّن والتصنيف والمنطقة."],
        ["كل شيء في صفحة", "الوصف وطريقة التحضير لكل طبق."],
      ],
    },
  },
  "to-do-list": {
    en: {
      need: "Finishing a task should feel good enough to do the next one.",
      highlights: [
        ["A small reward", "An animation when a task is done, in CSS only."],
        ["It remembers", "The list is still there on the next visit."],
      ],
    },
    ar: {
      need: "إنهاء مهمة يجب أن يشجّعك على التي تليها.",
      highlights: [
        ["مكافأة صغيرة", "حركة عند إتمام المهمة بـ CSS فقط."],
        ["يتذكّر", "تبقى القائمة في زيارتك التالية."],
      ],
    },
  },
  "dr-john-watson": {
    en: {
      need: "Long articles are tiring on a crowded page.",
      highlights: [
        ["Made for reading", "Type and spacing chosen for long text."],
        ["A character", "Dr. Watson swaps his medical bag for code."],
      ],
    },
    ar: {
      need: "المقالات الطويلة مرهقة في صفحة مزدحمة.",
      highlights: [
        ["مصمم للقراءة", "خطوط ومسافات تناسب النص الطويل."],
        ["له شخصية", "د. واطسون يستبدل حقيبته الطبية بالكود."],
      ],
    },
  },
  "dina-farms": {
    en: {
      need: "A product range changes, and its slider should not need rewriting each time.",
      highlights: [
        ["Any number of images", "The same slider fits any range."],
        ["Automatic and manual", "Both work without fighting each other."],
      ],
    },
    ar: {
      need: "تتغيّر مجموعة المنتجات، ولا يجب إعادة كتابة شريط الصور كل مرة.",
      highlights: [
        ["أي عدد من الصور", "الشريط نفسه يناسب أي مجموعة."],
        ["تلقائي ويدوي", "يعملان معًا دون تعارض."],
      ],
    },
  },
  bazel: {
    en: {
      need: "A landing page has a few seconds to make an impression.",
      highlights: [
        ["Design first", "Layout, spacing and type do the work."],
        ["Reveals on scroll", "Content appears as you reach it."],
      ],
    },
    ar: {
      need: "أمام صفحة الهبوط ثوانٍ قليلة لتترك أثرًا.",
      highlights: [
        ["التصميم أولًا", "التخطيط والمسافات والخطوط تقوم بالمهمة."],
        ["ظهور مع التمرير", "يظهر المحتوى عندما تصل إليه."],
      ],
    },
  },
  weather: {
    en: {
      need: "You want the weather for a place in one look, on whatever screen you have.",
      highlights: [
        ["Any location", "Current conditions and a short forecast."],
        ["Clear when nothing is found", "Unknown places get a proper message."],
      ],
    },
    ar: {
      need: "تريد معرفة الطقس في مكان ما بنظرة واحدة وعلى أي شاشة.",
      highlights: [
        ["أي مكان", "الحالة الحالية وتوقعات قصيرة."],
        ["واضح عند عدم وجود نتيجة", "رسالة مناسبة للأماكن غير المعروفة."],
      ],
    },
  },
};
