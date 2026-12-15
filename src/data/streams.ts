// Moroccan baccalaureate streams (شعب البكالوريا) used across Masari.

export type StreamCode =
  | "SM"
  | "PC"
  | "SVT"
  | "SAGRO"
  | "STE"
  | "STM"
  | "SE"
  | "SGC"
  | "LET"
  | "SH"
  | "ARTS"
  | "ASIL"
  | "PRO";

export type Stream = {
  code: StreamCode;
  label: string; // value stored in the user profile (masari_user_track)
  short: string;
  subjects: string[]; // main subjects used by the grades analysis
};

export const streams: Stream[] = [
  {
    code: "SM",
    label: "العلوم الرياضية",
    short: "علوم رياضية (أ / ب)",
    subjects: ["الرياضيات", "الفيزياء والكيمياء", "علوم الحياة والأرض / علوم المهندس", "الفلسفة", "اللغة الفرنسية", "اللغة الإنجليزية"],
  },
  {
    code: "PC",
    label: "العلوم الفيزيائية",
    short: "علوم فيزيائية (PC)",
    subjects: ["الفيزياء والكيمياء", "الرياضيات", "علوم الحياة والأرض", "الفلسفة", "اللغة الفرنسية", "اللغة الإنجليزية"],
  },
  {
    code: "SVT",
    label: "علوم الحياة والأرض",
    short: "علوم الحياة والأرض (SVT)",
    subjects: ["علوم الحياة والأرض", "الفيزياء والكيمياء", "الرياضيات", "الفلسفة", "اللغة الفرنسية", "اللغة الإنجليزية"],
  },
  {
    code: "SAGRO",
    label: "العلوم الزراعية",
    short: "علوم زراعية",
    subjects: ["العلوم الزراعية", "علوم الحياة والأرض", "الفيزياء والكيمياء", "الرياضيات", "الفلسفة", "اللغة الفرنسية"],
  },
  {
    code: "STE",
    label: "علوم وتكنولوجيات كهربائية",
    short: "علوم وتكنولوجيات كهربائية (STE)",
    subjects: ["علوم المهندس", "الرياضيات", "الفيزياء والكيمياء", "الفلسفة", "اللغة الفرنسية", "اللغة الإنجليزية"],
  },
  {
    code: "STM",
    label: "علوم وتكنولوجيات ميكانيكية",
    short: "علوم وتكنولوجيات ميكانيكية (STM)",
    subjects: ["علوم المهندس", "الرياضيات", "الفيزياء والكيمياء", "الفلسفة", "اللغة الفرنسية", "اللغة الإنجليزية"],
  },
  {
    code: "SE",
    label: "العلوم الاقتصادية",
    short: "علوم اقتصادية",
    subjects: ["الاقتصاد العام والإحصاء", "الرياضيات", "المحاسبة والرياضيات المالية", "الاقتصاد والتنظيم الإداري للمقاولات", "الفلسفة", "اللغة الفرنسية"],
  },
  {
    code: "SGC",
    label: "علوم التدبير المحاسباتي",
    short: "علوم التدبير المحاسباتي",
    subjects: ["المحاسبة والرياضيات المالية", "الرياضيات", "الاقتصاد العام والإحصاء", "المعلوميات التدبيرية", "الفلسفة", "اللغة الفرنسية"],
  },
  {
    code: "LET",
    label: "الآداب",
    short: "آداب",
    subjects: ["اللغة العربية", "اللغة الفرنسية", "اللغة الإنجليزية", "الفلسفة", "التاريخ والجغرافيا", "التربية الإسلامية"],
  },
  {
    code: "SH",
    label: "العلوم الإنسانية",
    short: "علوم إنسانية",
    subjects: ["التاريخ والجغرافيا", "الفلسفة", "اللغة العربية", "اللغة الفرنسية", "اللغة الإنجليزية", "الرياضيات"],
  },
  {
    code: "ARTS",
    label: "الفنون التطبيقية",
    short: "فنون تطبيقية",
    subjects: ["الرسم والتصميم", "تاريخ الفن", "الوسائط البصرية", "الرياضيات", "الفلسفة", "اللغة الفرنسية"],
  },
  {
    code: "ASIL",
    label: "التعليم الأصيل",
    short: "تعليم أصيل",
    subjects: ["اللغة العربية", "العلوم الشرعية", "الفلسفة", "التاريخ والجغرافيا", "اللغة الفرنسية", "اللغة الإنجليزية"],
  },
  {
    code: "PRO",
    label: "بكلوريا مهنية",
    short: "بكالوريا مهنية",
    subjects: ["المواد المهنية التطبيقية", "المواد المهنية النظرية", "الرياضيات", "الفيزياء والكيمياء", "اللغة الفرنسية", "اللغة العربية"],
  },
];

// Older profiles stored these labels before the stream list was split.
const legacyLabels: Record<string, StreamCode> = {
  "العلوم التجريبية": "PC",
  "الآداب والعلوم الإنسانية": "LET",
};

export function streamFromTrack(track: string | null | undefined): StreamCode | null {
  if (!track) return null;
  const found = streams.find((s) => s.label === track);
  if (found) return found.code;
  return legacyLabels[track] ?? null;
}

export function getStream(code: StreamCode): Stream {
  return streams.find((s) => s.code === code) ?? streams[0];
}
