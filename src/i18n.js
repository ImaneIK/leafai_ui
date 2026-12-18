import React, { createContext, useContext, useEffect, useState } from "react";

export const LANGS = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "ar", label: "عربي" },
];

const T = {
  en: {
    languageLabel: "Language",
    feedbackShort: "Feedback",
    feedbackLong: "Give feedback",
    heroTitle: "Know what your plants are telling you.",
    heroSub:
      "Upload a photo of a potato leaf and get an instant diagnosis, so you can act before the problem spreads.",
    feedbackLink: "Share your thoughts and help us improve",
    scanTitle: "Scan a leaf",
    scanSub: "Drop a photo, upload one, or try a sample.",
    addPhoto: "Add a photo of a leaf",
    dragHint: " or drag one here",
    takePhoto: "Take a photo",
    upload: "Upload",
    cancel: "Cancel",
    capture: "Capture photo",
    analyzing: "Analyzing your leaf…",
    diagnose: "Diagnose leaf",
    analyzingBtn: "Analyzing…",
    clear: "Clear",
    diagnosis: "Diagnosis",
    confidence: "Confidence",
    scanAnother: "Scan another leaf",
    orSample: "Or try a sample",
    sampleAria: (n) => `Use sample ${n}`,
    selectedAlt: "Selected potato leaf",
    how: {
      "link": "How does it work?",
      "title": "How does it work?",
      "sub": "No technical knowledge needed. Here’s what happens in a few seconds.",
      "steps": [
        {
          "title": "Share a photo",
          "text": "Take a picture of a potato leaf, or upload one from your phone or computer."
        },
        {
          "title": "The AI takes a look",
          "text": "Our AI has learned from many photos of healthy and sick leaves. It compares yours with what it has seen before, a bit like an experienced farmer would."
        },
        {
          "title": "You get an answer",
          "text": "In seconds you see whether the leaf looks healthy or shows early or late blight, and how sure the AI is."
        }
      ],
      "detectTitle": "What can it spot?",
      "conditions": [
        {
          "name": "Early blight",
          "text": "Brown spots with ring-like patterns, usually on older leaves."
        },
        {
          "name": "Late blight",
          "text": "Dark, soaked-looking patches that spread fast, especially in damp weather."
        },
        {
          "name": "Healthy",
          "text": "No signs of disease. Keep up the good care!"
        }
      ],
      "confidenceTitle": "What does “confidence” mean?",
      "confidenceText": "It shows how sure the AI is. A high percentage means a clear match; a low one means you should retake the photo or ask an expert.",
      "tipsTitle": "Tips for a good photo",
      "tips": [
        "One leaf, filling most of the frame",
        "Natural daylight, no flash",
        "Sharp image, on a plain background if possible"
      ],
      "disclaimer": "LEAF.AI is a helpful guide, not a replacement for an expert. If you’re unsure, check with an agronomist. It only works on potato leaves."
    },

    labels: { healthy: "Healthy", early: "Early blight", late: "Late blight" },
    errors: {
      sampleLoad: "Could not load sample image.",
      dropImage: "Please drop an image file.",
      convert: "Image conversion failed.",
      predict: "Prediction failed. Please try again.",
      camBlocked:
        "Camera access was blocked. Allow it in your browser settings, or upload a photo instead.",
      captureFail: "Could not capture the photo.",
    },
  },

  fr: {
    languageLabel: "Langue",
    feedbackShort: "Avis",
    feedbackLong: "Donner mon avis",
    heroTitle: "Comprenez ce que vos plantes vous disent.",
    heroSub:
      "Importez une photo de feuille de pomme de terre et obtenez un diagnostic instantané pour agir avant que le problème ne se propage.",
    feedbackLink: "Donnez votre avis et aidez-nous à nous améliorer",
    scanTitle: "Analyser une feuille",
    scanSub: "Déposez une photo, importez-en une ou essayez un exemple.",
    addPhoto: "Ajoutez une photo de feuille",
    dragHint: " ou glissez-la ici",
    takePhoto: "Prendre une photo",
    upload: "Importer",
    cancel: "Annuler",
    capture: "Capturer la photo",
    analyzing: "Analyse de votre feuille…",
    diagnose: "Diagnostiquer la feuille",
    analyzingBtn: "Analyse…",
    clear: "Effacer",
    diagnosis: "Diagnostic",
    confidence: "Confiance",
    scanAnother: "Analyser une autre feuille",
    orSample: "Ou essayez un exemple",
    sampleAria: (n) => `Utiliser l’exemple ${n}`,
    selectedAlt: "Feuille de pomme de terre sélectionnée",
    how: {
      "link": "Comment ça marche ?",
      "title": "Comment ça marche ?",
      "sub": "Aucune connaissance technique requise. Voici ce qui se passe en quelques secondes.",
      "steps": [
        {
          "title": "Partagez une photo",
          "text": "Prenez en photo une feuille de pomme de terre, ou importez-en une depuis votre téléphone ou votre ordinateur."
        },
        {
          "title": "L’IA l’examine",
          "text": "Notre IA a appris à partir de nombreuses photos de feuilles saines et malades. Elle compare la vôtre à ce qu’elle a déjà vu, un peu comme un agriculteur expérimenté."
        },
        {
          "title": "Vous obtenez une réponse",
          "text": "En quelques secondes, vous voyez si la feuille semble saine ou touchée par l’alternariose ou le mildiou, et à quel point l’IA en est sûre."
        }
      ],
      "detectTitle": "Que peut-elle repérer ?",
      "conditions": [
        {
          "name": "Alternariose",
          "text": "Taches brunes en forme d’anneaux, surtout sur les feuilles les plus âgées."
        },
        {
          "name": "Mildiou",
          "text": "Taches sombres d’aspect détrempé qui s’étendent vite, surtout par temps humide."
        },
        {
          "name": "Saine",
          "text": "Aucun signe de maladie. Continuez ainsi !"
        }
      ],
      "confidenceTitle": "Que veut dire « confiance » ?",
      "confidenceText": "C’est le degré de certitude de l’IA. Un pourcentage élevé indique un résultat net ; un pourcentage faible signifie qu’il vaut mieux reprendre la photo ou demander l’avis d’un expert.",
      "tipsTitle": "Conseils pour une bonne photo",
      "tips": [
        "Une seule feuille, qui remplit presque tout le cadre",
        "Lumière naturelle, sans flash",
        "Image nette, sur un fond uni si possible"
      ],
      "disclaimer": "LEAF.AI est une aide, pas un remplacement d’un expert. En cas de doute, consultez un agronome. L’outil ne fonctionne que sur les feuilles de pomme de terre."
    },

    labels: { healthy: "Saine", early: "Alternariose", late: "Mildiou" },
    errors: {
      sampleLoad: "Impossible de charger l’image d’exemple.",
      dropImage: "Veuillez déposer un fichier image.",
      convert: "Échec de la conversion de l’image.",
      predict: "La prédiction a échoué. Veuillez réessayer.",
      camBlocked:
        "L’accès à la caméra est bloqué. Autorisez-le dans les paramètres du navigateur, ou importez une photo.",
      captureFail: "Impossible de capturer la photo.",
    },
  },

  ar: {
    languageLabel: "اللغة",
    feedbackShort: "رأيك",
    feedbackLong: "أرسل رأيك",
    heroTitle: "افهم ما تقوله لك نباتاتك.",
    heroSub:
      "ارفع صورة لورقة بطاطس واحصل على تشخيص فوري لتتصرف قبل أن تنتشر المشكلة.",
    feedbackLink: "شاركنا رأيك وساعدنا على التحسين",
    scanTitle: "افحص ورقة",
    scanSub: "اسحب صورة، أو ارفعها، أو جرّب عيّنة.",
    addPhoto: "أضف صورة لورقة",
    dragHint: " أو اسحبها هنا",
    takePhoto: "التقاط صورة",
    upload: "رفع",
    cancel: "إلغاء",
    capture: "التقاط الصورة",
    analyzing: "جارٍ تحليل الورقة…",
    diagnose: "تشخيص الورقة",
    analyzingBtn: "جارٍ التحليل…",
    clear: "مسح",
    diagnosis: "التشخيص",
    confidence: "نسبة الثقة",
    scanAnother: "افحص ورقة أخرى",
    orSample: "أو جرّب عيّنة",
    sampleAria: (n) => `استخدم العيّنة ${n}`,
    selectedAlt: "ورقة البطاطس المحددة",
    how: {
      "link": "كيف يعمل؟",
      "title": "كيف يعمل؟",
      "sub": "لا تحتاج إلى أي خبرة تقنية. إليك ما يحدث في بضع ثوانٍ.",
      "steps": [
        {
          "title": "شارك صورة",
          "text": "التقط صورة لورقة بطاطس، أو ارفعها من هاتفك أو حاسوبك."
        },
        {
          "title": "الذكاء الاصطناعي يفحصها",
          "text": "تعلّم نظامنا من صور كثيرة لأوراق سليمة ومريضة. يقارن صورتك بما رآه من قبل، تماماً كما يفعل مزارع ذو خبرة."
        },
        {
          "title": "تحصل على الإجابة",
          "text": "خلال ثوانٍ تعرف إن كانت الورقة تبدو سليمة أو مصابة باللفحة المبكرة أو المتأخرة، ومدى تأكّد النظام من ذلك."
        }
      ],
      "detectTitle": "ماذا يستطيع أن يكتشف؟",
      "conditions": [
        {
          "name": "اللفحة المبكرة",
          "text": "بقع بنية على شكل حلقات، تظهر غالباً على الأوراق الأكبر عمراً."
        },
        {
          "name": "اللفحة المتأخرة",
          "text": "بقع داكنة تبدو مبللة وتنتشر بسرعة، خاصة في الطقس الرطب."
        },
        {
          "name": "سليمة",
          "text": "لا توجد علامات مرض. واصل العناية الجيدة!"
        }
      ],
      "confidenceTitle": "ماذا تعني «نسبة الثقة»؟",
      "confidenceText": "تُظهر مدى تأكّد النظام من نتيجته. النسبة العالية تعني تطابقاً واضحاً، والمنخفضة تعني أن عليك إعادة التقاط الصورة أو استشارة خبير.",
      "tipsTitle": "نصائح لالتقاط صورة جيدة",
      "tips": [
        "ورقة واحدة تملأ معظم الإطار",
        "ضوء النهار الطبيعي دون فلاش",
        "صورة واضحة وعلى خلفية بسيطة إن أمكن"
      ],
      "disclaimer": "LEAF.AI أداة مساعدة وليست بديلاً عن الخبير. إذا كنت غير متأكد، استشر مهندساً زراعياً. يعمل فقط مع أوراق البطاطس."
    },

    labels: { healthy: "سليمة", early: "اللفحة المبكرة", late: "اللفحة المتأخرة" },
    errors: {
      sampleLoad: "تعذّر تحميل صورة العيّنة.",
      dropImage: "يرجى إسقاط ملف صورة.",
      convert: "فشل تحويل الصورة.",
      predict: "فشل التنبؤ. حاول مرة أخرى.",
      camBlocked:
        "تم حظر الوصول إلى الكاميرا. اسمح به من إعدادات المتصفح، أو ارفع صورة بدلاً من ذلك.",
      captureFail: "تعذّر التقاط الصورة.",
    },
  },
};

const STORAGE_KEY = "leafai-lang";

const getInitialLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && T[saved]) return saved;
  } catch {
    /* storage unavailable */
  }
  const browser = (navigator.language || "en").slice(0, 2);
  return T[browser] ? browser : "en";
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(getInitialLang);
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, dir]);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, dir, isRtl: dir === "rtl", t: T[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);