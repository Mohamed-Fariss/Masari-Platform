// Typical post-bac calendar in Morocco. Months are based on the 2025 campaign and are
// indicative: exact dates are announced every year by the ministry and each school.

export type CalendarEvent = {
  id: string;
  months: string;
  title: string;
  detail: string;
  schoolIds?: string[];
  link?: { label: string; url: string };
  // Day of the calendar reminder (.ics), a little before the usual opening. Not an official date.
  remind?: { month: number; day: number };
};

export const calendarEvents: CalendarEvent[] = [
  {
    id: "orientation",
    months: "شتنبر – مارس",
    title: "مرحلة الاستكشاف والتوجيه",
    detail: "اجتز اختبار الميول، احسب نقطتك المتوقعة، وابحث عن المدارس التي تناسب شعبتك. تحدث مع مستشار التوجيه في مؤسستك.",
  },
  {
    id: "cpge",
    remind: { month: 5, day: 15 },
    months: "ماي – يونيو",
    title: "الترشيح للأقسام التحضيرية (CPGE)",
    detail: "في 2025 امتد الترشيح من 26 ماي إلى 17 يونيو. الانتقاء على أساس النقط.",
    schoolIds: ["cpge"],
    link: { label: "cpge.ac.ma", url: "https://www.cpge.ac.ma" },
  },
  {
    id: "bac-exam",
    remind: { month: 5, day: 20 },
    months: "يونيو",
    title: "الامتحان الوطني الموحد للبكالوريا",
    detail: "يمثل 50% من معدل البكالوريا و75% من نقطة الانتقاء في أغلب المدارس. ركّز على المواد ذات المعامل الكبير.",
  },
  {
    id: "cursussup",
    remind: { month: 6, day: 15 },
    months: "يونيو – يوليوز",
    title: "الترشيح عبر بوابة Cursussup (ENSA، ENSAM، الطب، ENCG...)",
    detail: "في 2025، امتد الترشيح لـ ENSA من 20 يونيو إلى 10 يوليوز. أنشئ حسابك مبكراً وجهّز وثائقك.",
    schoolIds: ["ensa", "ensam", "medecine", "encg"],
    link: { label: "cursussup.gov.ma", url: "https://www.cursussup.gov.ma" },
  },
  {
    id: "ena",
    remind: { month: 6, day: 15 },
    months: "يونيو – يوليوز",
    title: "التسجيل في مباراة الهندسة المعمارية (ENA)",
    detail: "اختر مدرسة واحدة من الست عند التسجيل، ثم اختبار QCM واختبار الرسم.",
    schoolIds: ["ena"],
    link: { label: "concoursena.ma", url: "https://www.concoursena.ma" },
  },
  {
    id: "concours",
    remind: { month: 7, day: 5 },
    months: "يوليوز",
    title: "لوائح الانتقاء الأولي والمباريات الكتابية",
    detail: "تُنشر لوائح المنتقين ثم تُجرى المباريات (QCM الهندسة، مباراة الطب، TAFEM...). في 2025 أُعلنت نتائج ENSA النهائية يوم 25 يوليوز.",
    schoolIds: ["ensa", "ensam", "medecine", "encg", "ispits"],
  },
  {
    id: "fst",
    remind: { month: 7, day: 25 },
    months: "يوليوز – غشت",
    title: "الترشيح لكليات العلوم والتقنيات (FST) والمدارس العليا للتكنولوجيا (EST)",
    detail: "في 2025 امتد الترشيح لـ FST من 28 يوليوز إلى 23 غشت، والتسجيل النهائي ابتداءً من 3 شتنبر.",
    schoolIds: ["fst", "est"],
    link: { label: "cursussup.gov.ma", url: "https://www.cursussup.gov.ma" },
  },
  {
    id: "minhaty",
    remind: { month: 7, day: 10 },
    months: "الصيف",
    title: "طلب المنحة الجامعية (منحتي)",
    detail: "قدّم طلب المنحة عبر البوابة الرسمية بمجرد فتحها، ولا تنتظر نتائج كل المباريات.",
    link: { label: "minhaty.ma", url: "https://www.minhaty.ma" },
  },
  {
    id: "open-access",
    remind: { month: 7, day: 15 },
    months: "يوليوز – شتنبر",
    title: "التسجيل في الكليات ذات الولوج المفتوح",
    detail: "FSJES، FLSH، كليات العلوم: سجّل كخطة بديلة حتى لو كنت تنتظر نتائج مباريات أخرى.",
    schoolIds: ["fsjes", "flsh", "fs"],
  },
];

export type ChecklistItem = { id: string; phase: string; text: string };

export const checklist: ChecklistItem[] = [
  { id: "riasec", phase: "الاستكشاف", text: "اجتياز اختبار الميول المهنية RIASEC" },
  { id: "grades", phase: "الاستكشاف", text: "تحليل نقط المواد وتحديد نقاط القوة والضعف" },
  { id: "simulate", phase: "الاستكشاف", text: "حساب نقطة الانتقاء ومقارنتها بعتبات المدارس" },
  { id: "shortlist", phase: "الاستكشاف", text: "اختيار 5 مدارس على الأقل (طموحة + واقعية + آمنة)" },
  { id: "parents", phase: "الاستكشاف", text: "مناقشة التقرير مع الأسرة ومستشار التوجيه" },
  { id: "docs", phase: "التحضير", text: "تجهيز الوثائق: البطاقة الوطنية، كشوف النقط، صور شخصية" },
  { id: "account", phase: "التحضير", text: "إنشاء حساب على بوابة cursussup.gov.ma" },
  { id: "practice", phase: "التحضير", text: "التدرب على مباريات السنوات الماضية (QCM)" },
  { id: "apply", phase: "الترشيح", text: "إرسال الترشيحات قبل آخر أجل لكل مدرسة" },
  { id: "scholarship", phase: "الترشيح", text: "تقديم طلب المنحة على minhaty.ma" },
  { id: "backup", phase: "الترشيح", text: "التسجيل في كلية ذات ولوج مفتوح كخطة بديلة" },
  { id: "results", phase: "النتائج", text: "تتبع لوائح الانتقاء ولوائح الانتظار بانتظام" },
];
