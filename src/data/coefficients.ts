import type { StreamCode } from "./streams";

// Subjects of the national exam (2e année bac) and their coefficients.
// Indicative: taken from orientation sites (2025/2026), not from the ministry's yearly note.
// Streams without a verified list are left out on purpose: the pupil types the coefficients in.
export type ExamSubject = { name: string; coef: number };

export const nationalExam: Partial<Record<StreamCode, ExamSubject[]>> = {
  PC: [
    { name: "الفيزياء والكيمياء", coef: 7 },
    { name: "الرياضيات", coef: 7 },
    { name: "علوم الحياة والأرض", coef: 5 },
    { name: "الفلسفة", coef: 2 },
    { name: "اللغة الإنجليزية", coef: 2 },
  ],
  SVT: [
    { name: "علوم الحياة والأرض", coef: 7 },
    { name: "الرياضيات", coef: 7 },
    { name: "الفيزياء والكيمياء", coef: 5 },
    { name: "الفلسفة", coef: 2 },
    { name: "اللغة الإنجليزية", coef: 2 },
  ],
  SM: [
    { name: "الرياضيات", coef: 9 },
    { name: "الفيزياء والكيمياء", coef: 7 },
    { name: "الفلسفة", coef: 2 },
    { name: "اللغة الإنجليزية", coef: 2 },
  ],
};

export const COEF_NOTE =
  "المعاملات استرشادية من مواقع التوجيه (2025/2026). تأكد منها في المذكرة الوزارية لشعبتك على men.gov.ma، ويمكنك تعديلها.";
