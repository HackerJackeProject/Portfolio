export type Project = {
  name: string;
  status: string;
  summary: string;
  points: string[];
  stack: string[];
  repo?: string; // add the URL to show a "View source" link
  note?: string;
};

export const projects: Project[] = [
  {
    name: "DoseLab",
    status: "In development",
    summary: "A medication-calculation and nursing-education web application.",
    points: [
      "Dosage, concentration, dilution and infusion calculations",
      "Weight-based, body surface area and reconstitution calculations",
      "Designed around automated testing and French-first localization",
    ],
    stack: ["JavaScript", "PWA", "Vitest"],
    note: "Educational tool. It does not prescribe or recommend doses.",
  },
  {
    name: "VeinVision AI",
    status: "Experimental prototype",
    summary: "A smartphone-based vein-visualization prototype for Android.",
    points: [
      "Camera capture and image processing designed to run on the device",
      "Privacy-conscious architecture",
      "Source written; not yet tested on a physical device",
    ],
    stack: ["Kotlin", "Jetpack Compose", "CameraX", "OpenCV"],
    repo: "https://github.com/hackerjacke440/VeinVisionAI",
    note: "Not a clinically validated medical device.",
  },
  {
    name: "ELJIHANI CARDIOLOGY LAB",
    status: "Early stage",
    summary: "An ECG analysis and educational project built on the MIT-BIH Arrhythmia Database.",
    points: [
      "ECG waveform visualization",
      "QRS detection with the Pan-Tompkins method",
      "Evaluation against reference annotations",
    ],
    stack: ["Python", "Streamlit", "Plotly"],
    note: "Educational analysis only. Not for clinical diagnosis.",
  },
];

/** Add only contributions that are actually merged. */
export const contributions: { repo: string; title: string; url: string }[] = [];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Kotlin", "C++", "HTML", "CSS"] },
  { group: "Development", items: ["React", "Node.js", "Git", "GitHub", "Web application development"] },
  { group: "Testing", items: ["Vitest", "Automated testing", "Debugging", "Quality assurance"] },
  { group: "Healthcare technology", items: ["Medical software", "Medication calculations", "Computer vision", "ECG signal processing"] },
];
