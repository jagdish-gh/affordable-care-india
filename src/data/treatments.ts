/**
 * All treatment content lives here. Add or remove an item and it will appear on
 * the home page, the treatments page, and in the enquiry form dropdown.
 */
export type TreatmentIcon =
  | "heart"
  | "joint"
  | "cancer"
  | "ivf"
  | "dental"
  | "cosmetic"
  | "eye"
  | "transplant"
  | "spine";

export interface Treatment {
  id: string;
  name: string;
  icon: TreatmentIcon;
  summary: string;
  tags: string[];
}

export const treatments: Treatment[] = [
  {
    id: "heart-surgery",
    name: "Heart surgery",
    icon: "heart",
    summary: "Bypass, valve replacement and angioplasty at leading cardiac centres.",
    tags: ["Bypass surgery", "Valve replacement", "Angioplasty"],
  },
  {
    id: "knee-hip-replacement",
    name: "Knee / hip replacement",
    icon: "joint",
    summary: "Joint replacement with modern implants and structured rehabilitation plans.",
    tags: ["Total knee replacement", "Total hip replacement", "Revision surgery"],
  },
  {
    id: "cancer-care",
    name: "Cancer care",
    icon: "cancer",
    summary: "Surgical, medical and radiation oncology through multidisciplinary hospital teams.",
    tags: ["Surgical oncology", "Chemotherapy", "Radiation therapy"],
  },
  {
    id: "ivf",
    name: "IVF & fertility",
    icon: "ivf",
    summary: "Fertility assessment, IVF and related treatments with clear, itemised costs.",
    tags: ["IVF", "ICSI", "Fertility assessment"],
  },
  {
    id: "dental",
    name: "Dental treatments",
    icon: "dental",
    summary: "Implants, crowns and full-mouth rehabilitation, often planned around one short trip.",
    tags: ["Dental implants", "Crowns & bridges", "Full-mouth rehabilitation"],
  },
  {
    id: "cosmetic",
    name: "Cosmetic surgery",
    icon: "cosmetic",
    summary: "Plastic and reconstructive procedures planned with qualified surgeons.",
    tags: ["Rhinoplasty", "Liposuction", "Reconstructive surgery"],
  },
  {
    id: "eye",
    name: "Eye treatments",
    icon: "eye",
    summary: "Cataract, LASIK and retinal care at specialised eye hospitals.",
    tags: ["Cataract surgery", "LASIK", "Retina care"],
  },
  {
    id: "transplant",
    name: "Kidney / liver transplant",
    icon: "transplant",
    summary: "Transplant evaluation and coordinated care for patients and donors.",
    tags: ["Kidney transplant", "Liver transplant", "Donor evaluation"],
  },
  {
    id: "spine",
    name: "Spine surgery",
    icon: "spine",
    summary: "Minimally invasive and complex spine procedures with rehabilitation support.",
    tags: ["Disc surgery", "Spinal fusion", "Minimally invasive surgery"],
  },
];

/** Extra choice shown in the form dropdown for people who are not sure yet. */
export const NOT_SURE_TREATMENT = {
  value: "not-sure",
  label: "Not sure yet / other",
} as const;

export const treatmentOptions = [
  ...treatments.map((treatment) => ({ value: treatment.id, label: treatment.name })),
  NOT_SURE_TREATMENT,
];

/** Returns a display label for any allowed form value. */
export function getTreatmentName(value: string): string {
  if (value === NOT_SURE_TREATMENT.value) return NOT_SURE_TREATMENT.label;
  return treatments.find((treatment) => treatment.id === value)?.name ?? value;
}
