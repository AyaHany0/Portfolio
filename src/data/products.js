import verayaChat from "../assets/marketing/veraya-chat.webp";
import verayaProblem from "../assets/marketing/veraya-problem.webp";
import verayaStore from "../assets/marketing/veraya-store.webp";
import nasalReel1 from "../assets/marketing/nasal-reel-1.webp";
import nasalReel2 from "../assets/marketing/nasal-reel-2.webp";
import nasalCard from "../assets/marketing/nasal-card.webp";

/**
 * Product thinking for the two products Aya started from nothing. Condensed from
 * her own documents: Ed3eli/brand (guidelines, reels, social) for Nasal and
 * storekit/marketing for VERAYA. Those documents call the personas assumptions,
 * so `personasNote` says so here too. Prices, private offers, competitor notes
 * and the campaign's unrevealed twist are left out on purpose.
 */
export const products = {
  nasal: {
    images: [nasalReel1, nasalReel2, nasalCard],
    en: {
      idea: "It began with a dua people say: “O Allah, include us in the prayers of the Muslims.” When you hear a good prayer, you say in your heart, “me too, Lord.” Nasal is a place built on that moment: you pray for yourself and for others, and people you may never meet pray for you.",
      promise:
        "Here you will know what to say, and find someone to pray for you.",
      personasNote:
        "Working assumptions that guided the decisions, not real people: men and women aged 18 to 35 in Egypt, on their phones.",
      personas: [
        {
          name: "Salma, 22",
          role: "A student",
          need: "To pray before her exams without repeating the same words.",
          answer: "Help writing a dua, and a card to share.",
        },
        {
          name: "Karim, 29",
          role: "Looking for a job",
          need: "Someone to pray for him, without his friends knowing he is worried.",
          answer: "A request with no name, and a count of who prayed.",
        },
        {
          name: "Mona, 34",
          role: "A mother whose father is ill",
          need: "To pray for her family, and ask them to pray for him.",
          answer: "One link for the family, and her duas in one place.",
        },
      ],
      positioning:
        "Dhikr apps give you content to read alone. Asking on social media is public and gets lost. Nasal is personal, shared and private at once.",
      brandNote:
        "I explored three directions and chose “Dawn”: the hands raised at night, and the light that comes after. The logo is the Arabic letter ن, the first letter of the name, drawn as two open hands with a morning star for its dot.",
      palette: ["#1B2340", "#3A2F4F", "#F3A37A", "#FBF4EA"],
      marketing: [
        [
          "Goal",
          "A quiet launch in January 2027, growing towards Ramadan, with no paid ads.",
        ],
        [
          "Content",
          "Four pillars: a dua for a moment (40%), pray for each other (25%), how to make dua (20%), inside Nasal (15%).",
        ],
        [
          "Rhythm",
          "16 reels in the first 30 days, on Instagram and TikTok, chosen from 30 written ideas.",
        ],
        [
          "Measure",
          "Shares and saves matter more than views. A review after two weeks decides which series continue.",
        ],
        [
          "Lines not crossed",
          "No promises that a prayer is answered, no fear, no fake requests, and a scholar reviews every religious text.",
        ],
      ],
      extra:
        "I also built the tool that makes the videos: each reel is a small text file, and Remotion turns it into a finished video in the brand's colours.",
      samplesAlt: [
        "Reel cover: “Me too, Lord”",
        "Reel cover: “Don't know what to say when you pray?”",
        "Dua card: “O Allah, include us in the prayers of the Muslims”",
      ],
    },
    ar: {
      idea: "بدأت من دعاء يقوله الناس: «اللهم أشركنا في دعوة المسلمين». عندما تسمع دعوة جميلة تقول في قلبك: «وأنا يا رب». نَسأل مكان مبني على هذه اللحظة: تدعو لنفسك ولغيرك، ويدعو لك أناس قد لا تقابلهم أبدًا.",
      promise: "هنا هتعرف تدعي، وهتلاقي اللي يدعيلك.",
      personasNote:
        "افتراضات عمل ساعدت على اتخاذ القرارات، وليست أشخاصًا حقيقيين: شباب وبنات من 18 إلى 35 في مصر، على الهاتف.",
      personas: [
        {
          name: "سلمى، 22",
          role: "طالبة",
          need: "أن تدعو قبل الامتحانات دون تكرار الكلام نفسه.",
          answer: "المساعدة في كتابة الدعاء، وبطاقة للمشاركة.",
        },
        {
          name: "كريم، 29",
          role: "يبحث عن عمل",
          need: "من يدعو له دون أن يعرف أصحابه أنه مهموم.",
          answer: "طلب من غير اسم، وعدد من دعوا له.",
        },
        {
          name: "منى، 34",
          role: "أم ووالدها مريض",
          need: "أن تدعو لأهلها، وتطلب منهم الدعاء لوالدها.",
          answer: "رابط واحد للعائلة، ودعواتها في مكان واحد.",
        },
      ],
      positioning:
        "تطبيقات الأذكار محتوى تقرؤه وحدك. والطلب على السوشيال ميديا علني ويضيع. نَسأل شخصي واجتماعي ومستور في الوقت نفسه.",
      brandNote:
        "جرّبت ثلاثة اتجاهات واخترت «فجر»: اليد التي تُرفع في الليل، والنور الذي يأتي بعده. اللوجو هو حرف «ن»، أول حروف الاسم، مرسوم ككفّين مفتوحتين ونقطته نجمة الفجر.",
      palette: ["#1B2340", "#3A2F4F", "#F3A37A", "#FBF4EA"],
      marketing: [
        [
          "الهدف",
          "إطلاق هادئ في يناير 2027 ينمو حتى رمضان، من غير إعلانات مدفوعة.",
        ],
        [
          "المحتوى",
          "أربعة أعمدة: دعوة لموقف (40%)، ادعوا لبعض (25%)، إزاي تدعي (20%)، من جوه نَسأل (15%).",
        ],
        [
          "الإيقاع",
          "16 ريل في أول 30 يومًا على إنستجرام وتيك توك، من بين 30 فكرة مكتوبة.",
        ],
        [
          "القياس",
          "المشاركات والحفظ أهم من المشاهدات. ومراجعة بعد أسبوعين تحدد أي سلسلة تستمر.",
        ],
        [
          "خطوط لا نتجاوزها",
          "لا وعد بالإجابة ولا تخويف ولا طلبات وهمية، وشيخ يراجع كل نص ديني.",
        ],
      ],
      extra:
        "وبنيت أيضًا الأداة التي تصنع الفيديوهات: كل ريل ملف نصي صغير، ويحوّله Remotion إلى فيديو جاهز بألوان البراند.",
      samplesAlt: [
        "غلاف ريل: وأنا يا رب",
        "غلاف ريل: مش عارف تدعي تقول إيه؟",
        "بطاقة دعاء: اللهم أشركنا في دعوة المسلمين",
      ],
    },
  },
  veraya: {
    images: [verayaChat, verayaProblem, verayaStore],
    en: {
      idea: "The brand has outgrown the inbox, but the inbox is still the shop. VERAYA builds a store that looks like the brand and fills it with the brand's own products, so the owner can try it for real before deciding.",
      promise: "Your Brand. Your Own Space.",
      personasNote:
        "Working assumptions with invented names, to be corrected by the first ten conversations with owners.",
      personas: [
        {
          name: "Nour, the maker",
          role: "Candles, crochet or ceramics by hand",
          need: "Fewer hours of replying, and a place as cared-for as her product.",
          answer: "Her products in a store she did not have to build.",
        },
        {
          name: "Karim, the fast seller",
          role: "Clothes in sizes and colours",
          need: "Orders that arrive complete, and to know what is left.",
          answer: "The order page, and stock for each size and colour.",
        },
        {
          name: "Dina, the brand builder",
          role: "Skincare, jewellery or home",
          need: "A store that is recognisably hers.",
          answer: "A moodboard she approves before it goes live.",
        },
      ],
      positioning:
        "A free tool gives you an empty store. VERAYA gives you yours: set up for you, in your identity, with a person to talk to.",
      brandNote:
        "The look is confident and warm: Midnight Plum and lavender, a geometric V, and Egyptian Arabic for anything that explains. The brand guidelines, the website and the social kit all follow it.",
      palette: ["#171622", "#BBA2EF", "#F7F5FA", "#D5BFAE"],
      marketing: [
        [
          "Goal",
          "Learn whether the message brings the right owners to WhatsApp, and start the first trials. No ad budget.",
        ],
        [
          "Campaign",
          "“See your store before you decide”: 30 days told in three acts, the chat, the store, then your store.",
        ],
        [
          "Content",
          "Every story starts in a chat and ends in the store. Funny first, then desirable, then the offer.",
        ],
        [
          "Channels",
          "Instagram first, because the owners already sell there. TikTok gets the same videos, and WhatsApp is where people become clients.",
        ],
        [
          "Measure",
          "Each series has its own keyword, so the first message says which video brought the person.",
        ],
        [
          "Lines not crossed",
          "No false urgency, no promised sales, and every example store is labelled as an example.",
        ],
      ],
      extra:
        "Behind the plan are 14 documents: audience, strategy, scripts, captions, a 30-day calendar, outreach and measurement.",
      samplesAlt: [
        "Reel cover: a page owner at 2 in the morning, asked “how much?” again and again",
        "Post: the brand has grown, and the DMs are still the same",
        "Reel cover: from logo to store, with an example design",
      ],
    },
    ar: {
      idea: "كبر البراند على الرسائل، لكن الرسائل ما زالت هي المتجر. تبني VERAYA متجرًا يشبه البراند وتملؤه بمنتجاته، ليجرّبه صاحبه فعلًا قبل أن يقرر.",
      promise: "Your Brand. Your Own Space.",
      personasNote:
        "افتراضات عمل بأسماء من الخيال، تُصحَّح بعد أول عشر محادثات مع أصحاب البراندات.",
      personas: [
        {
          name: "نور، الصانعة",
          role: "شموع أو كروشيه أو سيراميك يدوي",
          need: "وقت أقل في الرد، ومكان بجمال منتجها.",
          answer: "منتجاتها في متجر لم تضطر إلى بنائه.",
        },
        {
          name: "كريم، البائع السريع",
          role: "ملابس بمقاسات وألوان",
          need: "أوردرات تصل كاملة، ومعرفة المتبقي.",
          answer: "صفحة الأوردر، ومخزون لكل مقاس ولون.",
        },
        {
          name: "دينا، صاحبة الهوية",
          role: "عناية بالبشرة أو مجوهرات أو منزل",
          need: "متجر يُعرف أنه متجرها.",
          answer: "لوحة شكل توافق عليها قبل الإطلاق.",
        },
      ],
      positioning:
        "الأداة المجانية بتديك متجر فاضي. إحنا بنديك متجرك: جاهز لك وبهويتك، ومعك شخص تتحدث إليه.",
      brandNote:
        "شكل واثق ودافئ: بنفسجي ليلي ولافندر وحرف V هندسي، وعامية مصرية لكل ما يشرح. ويتبعه دليل الهوية والموقع ومحتوى السوشيال ميديا.",
      palette: ["#171622", "#BBA2EF", "#F7F5FA", "#D5BFAE"],
      marketing: [
        [
          "الهدف",
          "معرفة هل تجذب الرسالة أصحاب البراندات المناسبين إلى واتساب، وبدء أول التجارب. من غير ميزانية إعلانات.",
        ],
        [
          "الحملة",
          "«شوف متجرك قبل ما تقرر»: 30 يومًا في ثلاثة فصول، الشات ثم المتجر ثم متجرك أنت.",
        ],
        [
          "المحتوى",
          "كل حكاية تبدأ في شات وتنتهي في المتجر. تُضحك أولًا، ثم تُشوّق، ثم تعرض.",
        ],
        [
          "القنوات",
          "إنستجرام أولًا لأن أصحاب البراندات يبيعون عليه. وتيك توك بالفيديوهات نفسها، وواتساب حيث يصبح المهتم عميلًا.",
        ],
        [
          "القياس",
          "لكل سلسلة كلمة خاصة بها، فأول رسالة تخبرنا أي فيديو جاء بصاحبها.",
        ],
        [
          "خطوط لا نتجاوزها",
          "لا استعجال وهمي ولا وعود بالمبيعات، وكل متجر مثال مكتوب عليه أنه مثال.",
        ],
      ],
      extra:
        "وراء الخطة 14 ملفًا: الجمهور والاستراتيجية والسكريبتات والكابشن وتقويم 30 يومًا والتواصل والقياس.",
      samplesAlt: [
        "غلاف ريل: صاحب بيدج والساعة 2 بالليل",
        "بوست: البراند كبر والـ DMs لسه زي ما هي",
        "غلاف ريل: من لوجو لمتجر، تصميم مثال",
      ],
    },
  },
};
