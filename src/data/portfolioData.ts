export type FileId =
  | 'readme'
  | 'hydroponic'
  | 'fall_detect'
  | 'activity_monitor'
  | 'paper'
  | 'tech_stack'
  | 'achievements'
  | 'contact';

export type FileExtension = 'md' | 'py' | 'ino' | 'js' | 'pdf' | 'json' | 'log' | 'sh';

export interface WorkspaceFile {
  id: FileId;
  name: string;
  path: string;
  folder?: string;
  extension: FileExtension;
  language: string;
  shortDesc: string;
  badge?: {
    text: string;
    tone: 'emerald' | 'blue' | 'amber';
  };
  lineCount: number;
}

export const WORKSPACE_FILES: WorkspaceFile[] = [
  {
    id: 'readme',
    name: 'README.md',
    path: 'README.md',
    extension: 'md',
    language: 'Markdown',
    shortDesc: 'Overview, Engineering Profile & Core Metrics',
    badge: { text: 'HOME', tone: 'emerald' },
    lineCount: 64,
  },
  {
    id: 'hydroponic',
    name: 'hydroponic_ai.py',
    path: 'projects/hydroponic_ai.py',
    folder: 'projects',
    extension: 'py',
    language: 'Python 3.11',
    shortDesc: 'AI Hydroponic Tomato Farming Simulator',
    badge: { text: 'ML / SIM', tone: 'emerald' },
    lineCount: 48,
  },
  {
    id: 'fall_detect',
    name: 'fall_detect_iot.ino',
    path: 'projects/fall_detect_iot.ino',
    folder: 'projects',
    extension: 'ino',
    language: 'Arduino C++',
    shortDesc: 'Smart Fall Detection & Emergency Alert System',
    badge: { text: 'ESP32', tone: 'amber' },
    lineCount: 52,
  },
  {
    id: 'activity_monitor',
    name: 'activity_monitor.js',
    path: 'projects/activity_monitor.js',
    folder: 'projects',
    extension: 'js',
    language: 'JavaScript (ES2024)',
    shortDesc: 'AI-Powered User Activity Monitoring System',
    badge: { text: 'FULLSTACK', tone: 'blue' },
    lineCount: 46,
  },
  {
    id: 'paper',
    name: 'ijset_paper_2026.pdf',
    path: 'ijset_paper_2026.pdf',
    extension: 'pdf',
    language: 'PDF Document',
    shortDesc: 'IJSET Vol. 14 Issue 2 — Urban Pipeline Leak Prediction',
    badge: { text: '2026', tone: 'blue' },
    lineCount: 120,
  },
  {
    id: 'tech_stack',
    name: 'tech_stack.json',
    path: 'tech_stack.json',
    extension: 'json',
    language: 'JSON',
    shortDesc: 'Languages, Frameworks, Databases, IoT & Spoken',
    lineCount: 44,
  },
  {
    id: 'achievements',
    name: 'achievements.log',
    path: 'achievements.log',
    extension: 'log',
    language: 'Build Log',
    shortDesc: 'Education, Certifications & Hackathons Timeline',
    lineCount: 38,
  },
  {
    id: 'contact',
    name: 'contact.sh',
    path: 'contact.sh',
    extension: 'sh',
    language: 'Shell Script',
    shortDesc: 'Direct Channels, Email, Phone & Social Links',
    badge: { text: 'EXEC', tone: 'emerald' },
    lineCount: 32,
  },
];

export const PROFILE = {
  name: 'Prasanna S',
  role: 'Aspiring Software Development Engineer',
  degree: 'B.E. Computer Science & Engineering (2023–2027)',
  institution: 'Kongunadu College of Engineering and Technology, Trichy, India',
  cgpa: '8.01 / 10',
  summary:
    'Building resilient full-stack systems, applied machine learning simulators, and real-time ESP32 IoT telemetry pipelines using Java, Python, React, and modern web & embedded stacks.',
  email: 'prasannasanthoshkumar43@gmail.com',
  phone: '+91 9384402527',
  githubHandle: 'Prasanna5606',
  githubUrl: 'https://github.com/Prasanna5606',
  linkedinHandle: 'prasanna-s-5aa53a321',
  linkedinUrl: 'https://linkedin.com/in/prasanna-s-5aa53a321',
  metrics: [
    { label: 'CGPA (B.E. CSE)', value: '8.01', sub: 'Out of 10.0 • Semesters 1–6', accent: 'emerald' as const },
    { label: 'Core Systems', value: '3', sub: 'ML Sim, Embedded IoT & Full-Stack AI', accent: 'blue' as const },
    { label: 'Research Paper', value: '1 IJSET', sub: 'Vol. 14, Issue 2 (2026)', accent: 'amber' as const },
    { label: 'Graduation', value: '2027', sub: 'Open to SWE & Internships', accent: 'emerald' as const },
  ],
};

export interface ProjectMeta {
  id: 'hydroponic' | 'fall_detect' | 'activity_monitor';
  title: string;
  subtitle: string;
  domain: string;
  accent: 'emerald' | 'amber' | 'blue';
  role: string;
  architecture: string;
  stack: string[];
  outcomes: string[];
  codeSnippet: string;
  language: 'python' | 'cpp' | 'javascript';
}

export const PROJECTS: Record<'hydroponic' | 'fall_detect' | 'activity_monitor', ProjectMeta> = {
  hydroponic: {
    id: 'hydroponic',
    title: 'AI Hydroponic Tomato Farming Simulator',
    subtitle: 'Controlled-environment predictive yield modeling & closed-loop nutrient simulation',
    domain: 'Applied ML & Precision Agri-Sim',
    accent: 'emerald',
    role: 'ML Pipeline & Simulation Engine Developer',
    architecture: 'Sensor Telemetry Inputs -> Regression/Heuristic Yield Model -> Dynamic Nutrient & Microclimate Recommender',
    stack: ['Python', 'NumPy / Scikit-Learn', 'Microclimate Modeling', 'Interactive Telemetry'],
    outcomes: [
      'Simulates tomato biomass & fruit yield across EC, pH, temperature, and PPFD light regimes.',
      'Flags nutrient lockouts & thermal stress early with automated actuator recommendations.',
      'Provides real-time sensitivity feedback for controlled greenhouse optimization.',
    ],
    language: 'python',
    codeSnippet: `# hydroponic_ai.py — Controlled-Environment Tomato Yield Engine
from dataclasses import dataclass
from typing import Dict

@dataclass
class GrowEnv:
    ec_ms_cm: float     # Target: 2.0 – 3.2 mS/cm
    ph_level: float     # Target: 5.5 – 6.5
    temp_c: float       # Target: 21.0 – 26.0 °C
    ppfd: int           # Photosynthetic photon flux (µmol/m²/s)

class HydroponicYieldModel:
    """Predicts tomato yield (kg/m²) & nutrient corrective actions."""

    def evaluate(self, env: GrowEnv) -> Dict[str, object]:
        ec_score = max(0.0, 1.0 - abs(env.ec_ms_cm - 2.6) * 0.38)
        ph_score = max(0.0, 1.0 - abs(env.ph_level - 6.0) * 0.65)
        temp_score = max(0.0, 1.0 - abs(env.temp_c - 23.5) * 0.11)
        light_score = min(1.0, env.ppfd / 650.0)

        health_index = round((ec_score * 0.3 + ph_score * 0.3
                              + temp_score * 0.2 + light_score * 0.2) * 100, 1)
        predicted_yield = round(14.8 * (health_index / 100.0) ** 1.15, 2)

        return {
            "health_index": health_index,
            "yield_kg_m2": predicted_yield,
            "actuator": self._recommend(env),
        }

    def _recommend(self, env: GrowEnv) -> str:
        if env.ph_level < 5.5:
            return "DOSE_ALKALI: Raise pH toward 6.0"
        if env.ph_level > 6.5:
            return "DOSE_ACID: Lower pH to prevent Fe lockout"
        if env.ec_ms_cm < 2.0:
            return "INJECT_NPK: Boost nutrient conductivity"
        return "OPTIMAL_STATE: Maintain closed-loop flow"`,
  },
  fall_detect: {
    id: 'fall_detect',
    title: 'Smart Fall Detection & Emergency Alert System',
    subtitle: 'Wearable edge-compute ESP32 + MPU6050 real-time impact & orientation guardian',
    domain: 'Embedded IoT & Edge Safety',
    accent: 'amber',
    role: 'Embedded Firmware & Sensor Integration Lead',
    architecture: 'MPU6050 6-Axis IMU (I2C) -> ESP32 Threshold & Free-Fall FSM -> Local Buzzer + Emergency Alert Dispatch',
    stack: ['ESP32', 'MPU6050', 'Arduino C++', 'I2C Telemetry', 'Alert Pipeline'],
    outcomes: [
      'Sub-50ms tri-axial acceleration vector magnitude (SVM) & pitch/roll tilt computation on ESP32.',
      'Multi-stage verification (free-fall -> impact spike -> post-impact immobility) reduces false positives.',
      'Triggers instant audible buzzer + emergency notification payload for elderly/patient safety.',
    ],
    language: 'cpp',
    codeSnippet: `// fall_detect_iot.ino — ESP32 + MPU6050 Edge Fall Detection FSM
#include <Wire.h>
#include <MPU6050.h>

MPU6050 imu;
const float IMPACT_THRESHOLD_G = 2.75f;
const float TILT_THRESHOLD_DEG = 62.0f;
const int BUZZER_PIN = 26;

enum DeviceState { MONITORING, IMPACT_VERIFY, EMERGENCY_ALERT };
DeviceState state = MONITORING;

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);
  imu.initialize();
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  int16_t ax, ay, az, gx, gy, gz;
  imu.getMotion6(&ax, &ay, &az, &gx, &gy, &gz);

  float gForce = sqrt(sq(ax / 16384.0f) + sq(ay / 16384.0f) + sq(az / 16384.0f));
  float tiltDeg = atan2(abs(ax), abs(az)) * 57.2958f;

  if (gForce > IMPACT_THRESHOLD_G && tiltDeg > TILT_THRESHOLD_DEG) {
    state = EMERGENCY_ALERT;
    digitalWrite(BUZZER_PIN, HIGH);
    dispatchEmergencyAlert(gForce, tiltDeg);
  }
  delay(40); // 25 Hz deterministic sampling loop
}`,
  },
  activity_monitor: {
    id: 'activity_monitor',
    title: 'AI-Powered User Activity Monitoring System',
    subtitle: 'Real-time behavioral telemetry stream, anomaly scoring & security event triage',
    domain: 'Full-Stack Security & Behavioral AI',
    accent: 'blue',
    role: 'Full-Stack & Behavioral Analytics Developer',
    architecture: 'Client/API Telemetry Hooks -> Sliding-Window Baseline Scorer -> Real-Time Anomaly Feed & Alerting',
    stack: ['JavaScript', 'React.js', 'Node / REST Telemetry', 'MongoDB', 'Anomaly Scoring'],
    outcomes: [
      'Ingests authentication, navigation, and resource-access telemetry in real time.',
      'Scores behavioral deviations against historical user baselines to catch suspicious sessions.',
      'Surfaces triage-ready confidence scores and explainable flags in an operator console.',
    ],
    language: 'javascript',
    codeSnippet: `// activity_monitor.js — Behavioral Anomaly Detection Pipeline
export class ActivityMonitorEngine {
  constructor(baseline = { avgReqPerMin: 18, usualHours: [8, 22] }) {
    this.baseline = baseline;
    this.alertThreshold = 0.72;
  }

  scoreSessionEvent(event) {
    let risk = 0.08;
    const reasons = [];

    if (event.reqPerMin > this.baseline.avgReqPerMin * 2.5) {
      risk += 0.42;
      reasons.push('BURST_RATE_SPIKE');
    }
    if (event.geoJumpKm > 500) {
      risk += 0.36;
      reasons.push('IMPOSSIBLE_TRAVEL');
    }
    if (event.privilegeEscalation) {
      risk += 0.31;
      reasons.push('SENSITIVE_SCOPE_ACCESS');
    }

    const score = Math.min(0.99, Number(risk.toFixed(2)));
    return {
      ...event,
      riskScore: score,
      severity: score >= this.alertThreshold ? 'CRITICAL' : score >= 0.42 ? 'WARN' : 'OK',
      flags: reasons,
    };
  }
}`,
  },
};

export interface TechCategory {
  key: string;
  label: string;
  accent: 'emerald' | 'blue' | 'amber';
  items: { name: string; detail: string }[];
}

export const TECH_STACK: TechCategory[] = [
  {
    key: 'languages',
    label: 'Languages',
    accent: 'blue',
    items: [
      { name: 'Java', detail: 'Core OOP, DSA, Backend & Academic Systems' },
      { name: 'Python', detail: 'ML Modeling, Data Pipelines, Django & Scripting' },
    ],
  },
  {
    key: 'web_and_app',
    label: 'Web & App',
    accent: 'emerald',
    items: [
      { name: 'HTML5', detail: 'Semantic, accessible web markup' },
      { name: 'CSS3', detail: 'Responsive layouts, animations & modern UI' },
      { name: 'JavaScript', detail: 'ES6+, async telemetry & interactive frontends' },
      { name: 'Bootstrap', detail: 'Rapid responsive component scaffolding' },
      { name: 'React.js', detail: 'Component architecture & stateful web apps' },
      { name: 'Flutter', detail: 'Cross-platform mobile UI development' },
    ],
  },
  {
    key: 'databases',
    label: 'Databases',
    accent: 'blue',
    items: [
      { name: 'MySQL', detail: 'Relational schemas, joins & structured queries' },
      { name: 'MongoDB', detail: 'Document modeling & telemetry event storage' },
    ],
  },
  {
    key: 'hardware_iot',
    label: 'Hardware / IoT',
    accent: 'amber',
    items: [
      { name: 'ESP32', detail: 'Wi-Fi/BLE microcontroller edge systems' },
      { name: 'MPU6050', detail: '6-axis IMU motion & fall kinematics' },
      { name: 'Sensor Integration', detail: 'I2C/analog acquisition & threshold calibration' },
      { name: 'Arduino IDE', detail: 'Firmware flashing & serial telemetry debugging' },
    ],
  },
  {
    key: 'tools',
    label: 'Tools',
    accent: 'emerald',
    items: [
      { name: 'Git', detail: 'Branching, rebasing & clean commit history' },
      { name: 'GitHub', detail: 'Collaboration, repositories & code hosting' },
      { name: 'VS Code', detail: 'Primary IDE & debugging environment' },
    ],
  },
  {
    key: 'spoken',
    label: 'Spoken',
    accent: 'amber',
    items: [
      { name: 'Tamil', detail: 'Native fluency' },
      { name: 'English', detail: 'Professional working proficiency' },
      { name: 'Hindi', detail: 'Conversational fluency' },
      { name: 'Japanese (N4 Aspirant)', detail: 'JLPT N4 learner — grammar & kanji' },
    ],
  },
];

export interface AchievementEntry {
  id: string;
  timestamp: string;
  category: 'EDU' | 'CERT' | 'HACK' | 'PUB';
  title: string;
  org: string;
  detail: string;
  metric?: string;
}

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'edu-be',
    timestamp: '2023-08 .. 2027-05',
    category: 'EDU',
    title: 'B.E. Computer Science & Engineering',
    org: 'Kongunadu College of Engineering and Technology, Trichy, India',
    detail: 'Core coursework in Data Structures, Algorithms, DBMS, Operating Systems, AI/ML & Embedded IoT.',
    metric: 'CGPA: 8.01 / 10',
  },
  {
    id: 'pub-ijset',
    timestamp: '2026-02-14',
    category: 'PUB',
    title: 'IJSET Co-Authored Research Publication (Vol. 14, Issue 2)',
    org: 'International Journal of Science, Engineering and Technology',
    detail: '"An Intelligent System for Early Leak Prediction and Risk Localization in Urban Water Pipelines".',
    metric: 'Published 2026',
  },
  {
    id: 'hack-cognizant',
    timestamp: '2025-11-20',
    category: 'HACK',
    title: 'Certificate of Appreciation — Cognizant Technoverse Hackathon',
    org: 'Cognizant Technoverse',
    detail: 'Recognized for rapid prototyping and technical problem-solving in competitive engineering track.',
    metric: 'Appreciation',
  },
  {
    id: 'hack-sastra',
    timestamp: '2025-09-12',
    category: 'HACK',
    title: 'Participant — SASTRA University AI Hackathon & HACK $DAY',
    org: 'SASTRA Deemed University & HACK $DAY',
    detail: 'Built and pitched AI-driven prototypes under 24-hour sprint constraints.',
    metric: '2x Sprint',
  },
  {
    id: 'cert-ibm',
    timestamp: '2025-06-05',
    category: 'CERT',
    title: 'IBM SkillsBuild — Data Fundamentals',
    org: 'IBM SkillsBuild',
    detail: 'Data analytics lifecycle, cleaning, exploratory workflows & visualization fundamentals.',
  },
  {
    id: 'cert-infosys',
    timestamp: '2025-04-18',
    category: 'CERT',
    title: 'Infosys Springboard — Principles of Generative AI',
    org: 'Infosys Springboard',
    detail: 'Foundations of LLMs, prompt engineering, transformer architectures & responsible AI.',
  },
  {
    id: 'cert-mongo',
    timestamp: '2024-12-10',
    category: 'CERT',
    title: 'MongoDB Basics for Students',
    org: 'MongoDB University',
    detail: 'Document schemas, CRUD indexing, aggregation pipelines & Atlas fundamentals.',
  },
  {
    id: 'cert-django',
    timestamp: '2024-09-22',
    category: 'CERT',
    title: 'Python with Django',
    org: 'Backend Web Certification',
    detail: 'MVT architecture, ORM models, REST endpoints & server-side templates.',
  },
  {
    id: 'cert-java',
    timestamp: '2024-05-14',
    category: 'CERT',
    title: 'Java Programming',
    org: 'Core Java Certification',
    detail: 'Object-oriented design, collections framework, exception handling & multithreading basics.',
  },
  {
    id: 'edu-hsc',
    timestamp: '2022-06 .. 2023-04',
    category: 'EDU',
    title: 'Higher Secondary Certificate (HSC)',
    org: 'Raj Vidya Bhavan Matric Hr. Sec. School',
    detail: 'Completed Higher Secondary education with strong Computer Science & Mathematics foundation.',
    metric: 'Score: 88.8%',
  },
];

export const RESEARCH_PAPER = {
  title: 'An Intelligent System for Early Leak Prediction and Risk Localization in Urban Water Pipelines',
  journal: 'International Journal of Science, Engineering and Technology (IJSET)',
  volume: 'Volume 14, Issue 2, 2026',
  role: 'Co-Author',
  keywords: [
    'Early Leak Prediction',
    'Risk Localization',
    'Urban Water Pipelines',
    'Acoustic & Pressure Telemetry',
    'Machine Learning',
    'Smart Infrastructure',
  ],
  abstract:
    'Urban water distribution networks suffer substantial non-revenue water loss due to undetected subsurface leaks and delayed fault isolation. This paper presents an intelligent predictive monitoring architecture combining multi-node pressure transient and acoustic telemetry with machine learning classification and spatial risk localization. By identifying subtle pressure-drop signatures prior to catastrophic pipe bursts, the system narrows inspection zones to targeted pipeline segments and prioritizes maintenance dispatch.',
  pipelineStages: [
    {
      step: '01',
      title: 'Telemetry Acquisition',
      desc: 'Pressure & acoustic flow nodes sample hydraulic transients along urban distribution mains.',
      metric: 'Continuous Stream',
    },
    {
      step: '02',
      title: 'Signal Denoising & Features',
      desc: 'Extracts frequency-domain harmonics, pressure gradient deltas, and night-flow baselines.',
      metric: 'Noise Filtered',
    },
    {
      step: '03',
      title: 'ML Leak Prediction',
      desc: 'Classifies micro-leak signatures vs. normal demand surges for early warning alerts.',
      metric: 'Pre-Burst Detection',
    },
    {
      step: '04',
      title: 'Risk Localization',
      desc: 'Cross-correlates node arrival deltas to rank high-risk junction segments for field crews.',
      metric: 'Segment Ranked',
    },
  ],
  bibtex: `@article{prasanna2026urbanleak,
  title={An Intelligent System for Early Leak Prediction and Risk Localization in Urban Water Pipelines},
  author={Prasanna, S. and Co-Authors},
  journal={International Journal of Science, Engineering and Technology (IJSET)},
  volume={14},
  number={2},
  year={2026}
}`,
};
