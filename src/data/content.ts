import {
  ScanFace, Dumbbell, Apple, Droplets, Waves, Scissors,
  Shirt, PersonStanding, Microscope, Brain, type LucideIcon,
} from "lucide-react";

export interface Discipline {
  number: string; name: string; description: string;
  icon: LucideIcon; span: string; tone: "obsidian" | "stone" | "sage" | "line";
}

export const DISCIPLINES: Discipline[] = [
  { number: "01", name: "Facial Aesthetics", icon: ScanFace, span: "lg:col-span-7", tone: "obsidian",
    description: "Anatomy, facial proportions, skeletal structure, soft tissue distribution and facial harmony." },
  { number: "02", name: "Physique Maxxing", icon: Dumbbell, span: "lg:col-span-5", tone: "stone",
    description: "Muscle development, progressive overload, body composition, conditioning and recovery." },
  { number: "03", name: "Nutrition Maxxing", icon: Apple, span: "lg:col-span-5", tone: "sage",
    description: "Macronutrients, micronutrients, dietary quality, hydration and nutritional science." },
  { number: "04", name: "Skin Maxxing", icon: Droplets, span: "lg:col-span-7", tone: "line",
    description: "Skin biology, skincare ingredients, pigmentation, acne, sun protection and dermatological treatments." },
  { number: "05", name: "Hair Maxxing", icon: Waves, span: "lg:col-span-4", tone: "stone",
    description: "Hair biology, scalp health, styling, hair loss and evidence-based treatments." },
  { number: "06", name: "Grooming Maxxing", icon: Scissors, span: "lg:col-span-4", tone: "obsidian",
    description: "Eyebrows, facial hair, oral hygiene, fragrance and personal presentation." },
  { number: "07", name: "Style Maxxing", icon: Shirt, span: "lg:col-span-4", tone: "sage",
    description: "Clothing proportions, colour theory, wardrobe construction and personal style." },
  { number: "08", name: "Posture & Structural Health", icon: PersonStanding, span: "lg:col-span-4", tone: "line",
    description: "Spinal mechanics, mobility, ergonomics, posture and musculoskeletal health." },
  { number: "09", name: "Advanced Aesthetics", icon: Microscope, span: "lg:col-span-4", tone: "stone",
    description: "Orthodontics, cosmetic procedures, facial development and critical evaluation of interventions." },
  { number: "10", name: "Lifestyle & Mindset Maxxing", icon: Brain, span: "lg:col-span-4", tone: "sage",
    description: "Sleep, consistency, confidence, habit development and sustainable self-improvement." },
];

export const METHOD_STAGES = [
  { number: "01", title: "Discover", body: "Understand the underlying biology and fundamentals." },
  { number: "02", title: "Analyse", body: "Evaluate claims, research and individual variation." },
  { number: "03", title: "Develop", body: "Apply evidence-informed principles and sustainable habits." },
  { number: "04", title: "Refine", body: "Track progress, reassess and improve over time." },
];

export interface EvidenceTopic {
  id: string; name: string; summary: string;
  tags: ("BIOLOGY" | "EVIDENCE" | "RISK" | "RESEARCH")[];
  verdict: string; assessment: string;
}

export const EVIDENCE_TOPICS: EvidenceTopic[] = [
  { id: "starve", name: "Starvemaxxing", tags: ["BIOLOGY", "RISK"],
    verdict: "High risk — rejected",
    summary: "Extreme caloric restriction framed as a shortcut to facial definition.",
    assessment: "Severe energy restriction risks muscle loss, hormonal disruption, bone density reduction and disordered eating patterns. ARC documents these risks and teaches sustainable nutrition instead — this practice is never presented as a method." },
  { id: "bone", name: "Bonesmashing", tags: ["BIOLOGY", "RISK", "RESEARCH"],
    verdict: "Dangerous — no supporting evidence",
    summary: "Deliberately applying trauma to facial bones in the belief they will remodel favourably.",
    assessment: "Adult facial bones do not adapt to intentional trauma in a controlled way. The practice carries risks of fracture, nerve damage and permanent asymmetry. Covered strictly as a documented hazard." },
  { id: "mew", name: "Mewing", tags: ["EVIDENCE", "BIOLOGY"],
    verdict: "Limited evidence in adults",
    summary: "Tongue-posture technique claimed to reshape the palate and jawline.",
    assessment: "While tongue posture is relevant to orthodontic development in children, evidence for meaningful adult skeletal change is lacking. ARC presents the distinction between developmental and adult anatomy clearly." },
  { id: "jaw", name: "Jaw training", tags: ["EVIDENCE", "RISK"],
    verdict: "Limited evidence — joint risk",
    summary: "Chewing devices and extreme resistance work targeting the masseters.",
    assessment: "Muscle hypertrophy of the jaw is possible, but devices pose TMJ strain, dental damage and aesthetic trade-offs. Assessment focuses on risk-to-reward, not promotion." },
  { id: "face", name: "Facial exercises", tags: ["EVIDENCE", "RESEARCH"],
    verdict: "Mixed and limited",
    summary: "Repetitive facial movement routines claimed to tone and lift.",
    assessment: "Small studies show modest and inconsistent effects; repeated expression may contribute to dynamic lines. Presented with realistic expectations and methodological caveats." },
  { id: "diy", name: "DIY aesthetic procedures", tags: ["RISK", "BIOLOGY"],
    verdict: "High risk — discouraged",
    summary: "At-home versions of clinical procedures, from needling to injectables.",
    assessment: "Infection, scarring, vascular injury and irreversible damage are documented outcomes. ARC teaches risk recognition, sterile-boundary awareness and when a concern requires a qualified clinician." },
  { id: "ped", name: "Performance-enhancing drugs", tags: ["BIOLOGY", "RISK", "RESEARCH"],
    verdict: "Established effects — serious health risks",
    summary: "Anabolic agents used to accelerate physique development.",
    assessment: "Effects on muscle mass are well documented; so are cardiovascular, endocrine and psychological harms. ARC covers the pharmacology and risk profile for educational purposes only — never procurement or protocols." },
];

export const DIFFERENCES = [
  { number: "01", title: "Evidence first", body: "Distinguish scientific consensus, emerging research and unsupported claims." },
  { number: "02", title: "Holistic development", body: "Understand how nutrition, sleep, training, skincare and grooming interact." },
  { number: "03", title: "Individual variation", body: "Recognise the influence of genetics, anatomy, age and environment." },
  { number: "04", title: "Practical education", body: "Turn complex information into structured, understandable lessons." },
  { number: "05", title: "Sustainable progress", body: "Prioritise long-term health and realistic development over extreme interventions." },
];

export const PRICING_INCLUDED = [
  "All ten educational disciplines",
  "Structured course modules",
  "Written learning materials",
  "Scientific reference resources",
  "Knowledge checks",
  "Practical exercises",
  "Future curriculum updates (proposed)",
];
