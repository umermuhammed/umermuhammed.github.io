import {
  CommercialWebBuild,
  ExperienceItem,
  SkillCluster,
  UmerFlagshipProject,
} from './types';

export const UMER_PROFILE = {
  shortName: 'Umer Shaikh',
  fullName: 'Umer Muhammad Shaikh',
  headlineRole: 'Web & AI Engineer · Full-Stack Developer · Cloud Architect',
  location: 'Hyderabad, Sindh, Pakistan',
  email: 'umer.m6968@gmail.com',
  phone: '+92 343 2704244',
  linkedin: 'https://linkedin.com/in/umermuhammed',
  github: 'https://github.com/umermuhammed',
  devcoreUrl: 'https://devcore.solutions',
  portrait: '/assets/profile/umer-portrait.jpg',
  cutout: '/assets/profile/umer-cutout.png',
  education: {
    degree: 'B.E. Computer Systems Engineering',
    university: 'Mehran University of Engineering & Technology (MUET), Jamshoro',
    period: '2022 – 2026',
    cgpa: '3.38 / 4.00',
  },
  docs: {
    webAndAiCv: '/assets/docs/Umer_Muhammad_Shaikh_Web_and_AI_CV.docx',
    webDevCv: '/assets/docs/Umer_Muhammad_Shaikh_Web_Developer_CV.docx',
  },
  heroStats: [
    { value: '100% JSS', label: 'Upwork Top Rated status with 20+ shipped software projects' },
    { value: '99.5%', label: 'YOLO mAP@0.50 across 29 traffic sign classes & RPi 4 live feed' },
    { value: '242', label: 'Automated backend & frontend tests passing on ArchiGen 3D' },
    { value: '5+ Live', label: 'Production commercial storefronts & cloud SaaS systems' },
  ],
};

export const UMER_FLAGSHIPS: UmerFlagshipProject[] = [
  {
    slug: 'autonomous-traffic-sign-intelligence',
    index: '01',
    title: 'Autonomous Traffic Sign Intelligence',
    subtitle: 'Real-Time YOLO Detection, 4K Video Analytics & Raspberry Pi 4 Audio-Visual Alert System',
    domain: 'Computer Vision & Edge AI',
    year: '2025–2026',
    context: 'Final Year Project (FYP-II) · M.U.E.T. Jamshoro',
    role: 'Deep Learning, Streamlit App & Edge Hardware Engineer',
    status: '100% Objectives Complete',
    accent: '#00E5FF',
    visualKind: 'traffic-yolo',
    summary:
      'A cost-effective, camera-based autonomous driving perception prototype replacing expensive LiDAR rigs. Trained a lightweight YOLO detector (traffic_sign_detection.pt) on 10,000 annotated images across 29 classes (99.50% mAP@0.50), paired with an interactive Streamlit image/video analyzer and a Raspberry Pi 4 Model B live camera stream with real-time audio alerts.',
    heroStatement:
      '99.50% mAP@0.50 detection across 29 traffic sign classes, streaming from 4K street footage to live Raspberry Pi 4 hardware with real-time audio warnings.',
    problem:
      'Missed or misread stop signs, speed limits, and turn restrictions cause severe road accidents—yet LiDAR-equipped autonomous perception suites (like flagship EVs) remain cost-prohibitive for everyday vehicles and developing transport ecosystems.',
    solution:
      'Curated and augmented a 10,000-image Roboflow dataset across 29 classes (7,092 train / 1,884 val / 1,024 test), trained a 640×640 YOLO model on Tesla T4 GPU achieving 98.00% precision and 100.00% recall, built a dark-mode Streamlit inference portal with tunable confidence/IoU sliders and class analytics, and integrated a Raspberry Pi 4 Model B ribbon camera triggering live bounding boxes and audio alerts.',
    challenges: [
      'Preserving small-target sign accuracy under varying lighting and urban clutter across 29 restriction, speed, and signal classes.',
      'Processing 4K (3840×2160) city-street video frame-by-frame at ~11.8 FPS while exporting class distributions and downloadable annotated streams.',
      'Bridging desktop Streamlit inference cleanly onto a Raspberry Pi 4 Model B live browser camera feed with instantaneous audio-visual feedback.',
    ],
    results: [
      { value: '99.50%', label: 'mAP@0.50 Detection', context: '98.00% Precision · 100.00% Recall · 89.55% mAP@0.50–0.95' },
      { value: '10,000', label: 'Annotated Sign Images', context: '29 classes (7,092 train · 1,884 val · 1,024 test)' },
      { value: '11.8 FPS', label: '4K Street Video Speed', context: '529 frames · 950 detections across 9 classes in 44.9s' },
      { value: '0.083 s', label: 'Mean Image Inference', context: '0.06s–0.11s per image with live RPi 4 audio alerts' },
    ],
    techStack: [
      'Python',
      'YOLO (Ultralytics)',
      'PyTorch',
      'Streamlit',
      'OpenCV',
      'Roboflow',
      'Google Colab (Tesla T4)',
      'Raspberry Pi 4 Model B',
      'Browser Live Camera',
      'Audio Alert Engine',
    ],
    architecture: [
      {
        stage: '01 · Dataset',
        title: '10,000 Images · 29 Classes',
        detail: 'Roboflow-curated bounding boxes split 70.92% train, 18.84% val, 10.24% test.',
        badge: '29 Sign Classes',
      },
      {
        stage: '02 · Training',
        title: 'YOLO 640×640 (Tesla T4)',
        detail: 'Trained traffic_sign_detection.pt reaching 99.50% mAP@0.50 and 100% recall.',
        badge: '99.5% mAP@0.50',
      },
      {
        stage: '03 · App Layer',
        title: 'Streamlit Image & 4K Video',
        detail: 'Adjustable confidence/IoU thresholds, class distribution telemetry & annotated video export.',
        badge: '0.06–0.11s / img',
      },
      {
        stage: '04 · Edge Hardware',
        title: 'Raspberry Pi 4 + Audio Alerts',
        detail: 'Ribbon camera streams live browser detections (e.g. No Right Turn 0.91) with spoken alerts.',
        badge: 'Live Hardware',
      },
    ],
    captures: [
      { src: '/assets/projects/traffic-sign/image-results.jpg', caption: 'Streamlit Detection Suite: 3 street-scene detections in 0.08s at 0.40 confidence threshold', kind: 'product' },
      { src: '/assets/projects/traffic-sign/raspberry-pi.png', caption: 'Hardware Prototype: Raspberry Pi 4 Model B with ribbon-connected camera module', kind: 'hardware' },
      { src: '/assets/projects/traffic-sign/live-no-right-turn.png', caption: 'Live Raspberry Pi camera feed recognizing No Right Turn at 0.91 confidence with audio alert', kind: 'hardware' },
      { src: '/assets/projects/traffic-sign/live-speed-30.png', caption: 'Live Raspberry Pi camera feed recognizing Speed Limit 30 at 0.89 confidence', kind: 'hardware' },
      { src: '/assets/projects/traffic-sign/4k-street.jpg', caption: '4K (3840×2160) urban video processing: 529 frames, 950 detections across 9 classes at 11.8 FPS', kind: 'product' },
      { src: '/assets/projects/traffic-sign/app-home.jpg', caption: 'Streamlit Traffic Sign Detector interface with confidence, IoU & line-width controls', kind: 'product' },
    ],
  },
  {
    slug: 'archigen-3d-architect',
    index: '02',
    title: 'ArchiGen 3D',
    subtitle: 'AI-Based Conversational System for Automated 2D CAD & 3D Architectural Model Generation',
    domain: '3D AI & CAD Systems',
    year: '2026',
    context: 'MUET Computer Systems Engineering Thesis',
    role: 'Full-Stack Web, CAD Editor & 3D Pipeline Engineer',
    status: '212 Backend + 30 Frontend Tests',
    accent: '#FFB020',
    visualKind: 'archigen-cad',
    summary:
      'A full-stack conversational architecture web application transforming natural-language house briefs into Canonical Architectural JSON Schema v3.0 via Gemini 2.5 Flash, deterministic room/stair packing, geometric preflight repair, an interactive React SVG 2D CAD editor, and asynchronous Blender GLB 3D walkthroughs.',
    heroStatement:
      'Separating LLM intent parsing from deterministic architectural geometry—delivering editable 2D CAD plans and Blender GLB 3D walkthroughs in the browser.',
    problem:
      'Non-technical homeowners struggle with desktop CAD/BIM tools, while end-to-end generative models produce uneditable images or geometrically invalid layouts (overlapping rooms, missing doors, unaligned upper-floor stair openings).',
    solution:
      'Built a React + Vite + SVG + Three.js frontend connected to a Flask + MongoDB backend and asynchronous Blender worker. Gemini 2.5 Flash normalizes English prompts into strict meters-based Schema v3.0; deterministic layout & preflight modules validate room sizes, door walls, and U-stair risers (18 risers @ 0.1667m); users edit live in 2D CAD and inspect exported GLB models in Dollhouse or First-Person Walkthrough mode.',
    challenges: [
      'Enforcing hard user plot setbacks and exact room programs so the AI normalizer never injects unwanted default rooms.',
      'Managing asynchronous Blender 3D job states (build requested → running → completed/retry) and invalidating stale GLBs on CAD edits.',
      'Ensuring automated collision checks for furniture, wall-hosted openings, and multi-storey stair slab openings.',
    ],
    results: [
      { value: '212 / 212', label: 'Backend Unit & Integration Tests', context: 'Schema, compact-plot packer, stair & preflight suites' },
      { value: '30 / 30', label: 'Frontend Regression Tests', context: 'CAD pointer edits, undo/redo, layers & 3D walkthrough' },
      { value: 'Schema v3.0', label: 'Canonical JSON Contract', context: 'Unifies 2D SVG CAD geometry with Blender 3D GLB exports' },
      { value: '2 Modes', label: 'Dollhouse & Walkthrough 3D', context: 'Three.js interactive viewer with Day lighting & furniture edit' },
    ],
    techStack: [
      'React',
      'Vite',
      'SVG 2D CAD',
      'Three.js',
      'Python',
      'Flask',
      'Gemini 2.5 Flash',
      'MongoDB',
      'Blender Worker',
      'GLB / glTF',
    ],
    architecture: [
      {
        stage: '01 · Intent Parser',
        title: 'Gemini 2.5 Flash + 5-Step Wizard',
        detail: 'Normalizes plot dimensions, setbacks, and room briefs into Canonical JSON v3.0.',
        badge: 'NLP → JSON',
      },
      {
        stage: '02 · Geometry Solver',
        title: 'Deterministic Layout & Preflight',
        detail: 'Computes adjacency, compact-plot packing, wall-hosted doors, and U-stair clearances.',
        badge: '212 Tests',
      },
      {
        stage: '03 · 2D CAD Editor',
        title: 'React SVG + MongoDB Versions',
        detail: 'Interactive room resizing, AI room edits, undo/redo stack, and strict conflict diagnostics.',
        badge: '30 UI Tests',
      },
      {
        stage: '04 · 3D Worker',
        title: 'Async Blender → Three.js GLB',
        detail: 'Generates room slabs, wall cutouts, stairs, and furniture for 3D Dollhouse & Walkthrough.',
        badge: 'Blender GLB',
      },
    ],
    captures: [
      { src: '/assets/projects/archigen/cad-2d.png', caption: 'Interactive 2D CAD Floor Plan Editor with AI room refinement sidebar and validation checks', kind: 'product' },
      { src: '/assets/projects/archigen/dollhouse-3d.jpg', caption: 'Exterior 3D Dollhouse Viewer rendering generated two-storey residential GLB', kind: 'product' },
      { src: '/assets/projects/archigen/interior-3d.jpg', caption: 'First-person furnished 3D interior walkthrough generated by the Blender worker', kind: 'product' },
      { src: '/assets/projects/archigen/side-by-side.jpg', caption: 'Synchronized 2D architectural plan and 3D GLB build in one workspace', kind: 'architecture' },
      { src: '/assets/projects/archigen/furniture-3d.jpg', caption: 'Interactive 3D furniture position and rotation editor inside Three.js', kind: 'product' },
      { src: '/assets/projects/archigen/json-schema.png', caption: 'Canonical Architectural JSON Schema v3.0 output driving deterministic 3D builds', kind: 'architecture' },
    ],
  },
  {
    slug: 'autoscalemart-cloud',
    index: '03',
    title: 'AutoScaleMart',
    subtitle: 'Traffic-Responsive AWS Elastic Beanstalk E-Commerce Architecture with CloudFront & Multi-AZ RDS',
    domain: 'Cloud & Auto-Scaling',
    year: '2025–2026',
    context: 'Web & AI Developer CV · Cloud Systems Engineering',
    role: 'Cloud Architect & Full-Stack Engineer',
    status: 'CI/CD Automated',
    accent: '#38BDF8',
    visualKind: 'autoscalemart-aws',
    summary:
      'Developed a full-stack e-commerce application architected for traffic spikes on AWS Elastic Beanstalk—integrating Amazon CloudFront edge caching, S3 static/media asset delivery, traffic-responsive EC2 auto-scaling groups, Multi-AZ Amazon RDS replication, Dockerized builds via AWS CodePipeline, and CloudWatch operational dashboards.',
    heroStatement:
      'Engineered to absorb flash-sale traffic bursts seamlessly through Elastic Beanstalk auto-scaling, CloudFront edge offloading, and Multi-AZ RDS durability.',
    problem:
      'Single-server e-commerce deployments crash under promotional traffic surges, suffer high global asset latency, and risk single-point database downtime during peak checkout windows.',
    solution:
      'Containerized the React + Python/Node.js storefront with Docker, automated zero-downtime releases through AWS CodePipeline, fronted static product media with S3 + CloudFront CDN, backed transactional orders with Multi-AZ Amazon RDS, and wired CloudWatch alarms to drive Elastic Beanstalk auto-scaling and admin telemetry.',
    challenges: [
      'Tuning Elastic Beanstalk CPU/request-count scaling policies to spin up warm instances before checkout latency degrades.',
      'Offloading heavy catalog media to S3 + CloudFront with cache-invalidation rules so inventory updates reflect immediately.',
      'Configuring Multi-AZ Amazon RDS failover and surfacing real-time CloudWatch latency/error metrics inside the admin panel.',
    ],
    results: [
      { value: 'Multi-AZ', label: 'Amazon RDS Replication', context: 'Synchronous standby failover for checkout & order integrity' },
      { value: 'Auto-Scale', label: 'Elastic Beanstalk Fleet', context: 'Dynamic horizontal scaling driven by CloudWatch thresholds' },
      { value: 'CDN Edge', label: 'CloudFront + S3 Delivery', context: 'Global edge caching for storefront assets & product media' },
      { value: 'CI/CD', label: 'AWS CodePipeline + Docker', context: 'Automated build, container packaging, and rolling deployment' },
    ],
    techStack: [
      'React',
      'Python / Node.js',
      'SQL',
      'AWS Elastic Beanstalk',
      'Amazon RDS (Multi-AZ)',
      'Amazon CloudFront',
      'Amazon S3',
      'AWS CodePipeline',
      'Docker',
      'AWS CloudWatch',
    ],
    architecture: [
      {
        stage: '01 · Edge CDN',
        title: 'CloudFront + Amazon S3',
        detail: 'Serves React bundles and product catalog imagery from global edge POPs with low TTFB.',
        badge: 'Edge Cache',
      },
      {
        stage: '02 · Auto-Scale App',
        title: 'Elastic Beanstalk + Docker',
        detail: 'Load-balanced Python/Node.js API fleet scaling out automatically under RPS/CPU spikes.',
        badge: 'Zero-Downtime',
      },
      {
        stage: '03 · Resilient Data',
        title: 'Multi-AZ Amazon RDS',
        detail: 'ACID relational order & inventory store with automated synchronous standby replication.',
        badge: 'High Availability',
      },
      {
        stage: '04 · Ops & CI/CD',
        title: 'CodePipeline + CloudWatch',
        detail: 'Automated Git-to-Beanstalk deployments paired with live admin CloudWatch health metrics.',
        badge: 'Observability',
      },
    ],
    captures: [],
  },
  {
    slug: 'bipop-immunotherapy-platform',
    index: '04',
    title: 'BiPOP V4/V5 (BiDirImmune)',
    subtitle: 'Dual-Stream XGBoost Immunotherapy Prediction & Differential Evolution Platform',
    domain: 'Biomedical ML',
    year: '2025–2026',
    context: 'DEVCORE / Web & AI Developer CV',
    role: 'ML Pipeline & Flask Web Platform Engineer',
    status: 'Deployed on Railway',
    accent: '#A78BFA',
    visualKind: 'bipop-ml',
    summary:
      'Built a dual-stream machine learning framework using XGBoost and scikit-learn to train 148+ (scaled to 166) immune-response prediction models with concordance-based scoring, a SciPy Differential Evolution reverse therapy optimizer, SHAP explainability, and an interactive Flask + Three.js web platform supporting multi-species datasets on Railway Cloud.',
    heroStatement:
      '148+ concordance-scored XGBoost predictors paired with SciPy Differential Evolution for personalized multi-species immunotherapy optimization.',
    problem:
      'Researchers translating animal immunology experiments to human therapeutic predictions needed concordance-verified multi-model ensembles and a reverse-search optimizer capable of discovering candidate drug interventions.',
    solution:
      'Engineered dual-stream XGBoost prediction pipelines with Pandas/NumPy feature normalization and Joblib model serving, integrated SHAP interpretability and SciPy Differential Evolution reverse optimization, and delivered an interactive Flask + Bootstrap + Three.js web platform on Railway Cloud.',
    challenges: [
      'Managing memory footprint and fast cold starts across 148+ serialized Joblib XGBoost models on Railway Cloud.',
      'Computing dual-stream Pearson concordance gates so low-agreement predictions are flagged transparently.',
      'Rendering 146-cell radial immune signatures and reverse beam-search rankings cleanly in the browser.',
    ],
    results: [
      { value: '148–166', label: 'XGBoost Models', context: 'Dual-stream concordance-scored immune predictors' },
      { value: 'SciPy DE', label: 'Reverse Optimization', context: 'Personalized therapy search across target cell deltas' },
      { value: '13 Organs', label: 'Multi-Species & 3D View', context: 'Interactive Three.js anatomical & radial plots' },
      { value: 'SHAP', label: 'Feature Explainability', context: 'Transparent biomarker attribution inside Flask UI' },
    ],
    techStack: [
      'Python',
      'Flask',
      'XGBoost',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'SciPy',
      'SHAP',
      'Joblib',
      'Three.js',
      'Bootstrap',
      'Railway Cloud',
    ],
    architecture: [
      {
        stage: '01 · Data Layer',
        title: 'Multi-Species Clinical Tables',
        detail: 'Normalizes mouse, NHP, and human immune cell fold-changes into standardized vectors.',
        badge: 'Pandas · NumPy',
      },
      {
        stage: '02 · Dual-Stream ML',
        title: '148+ XGBoost Models',
        detail: 'Parallel Stream A & B ensembles scored for concordance with SHAP feature attributions.',
        badge: 'Joblib · SHAP',
      },
      {
        stage: '03 · Optimizer',
        title: 'SciPy Differential Evolution',
        detail: 'Searches candidate compound combinations minimizing error against target immune profiles.',
        badge: 'Reverse Design',
      },
      {
        stage: '04 · Web Platform',
        title: 'Flask + Bootstrap + Railway',
        detail: 'Interactive forward/reverse simulation UI with radar & radial cell visualizations.',
        badge: 'Railway Cloud',
      },
    ],
    captures: [
      { src: '/assets/projects/bipop/hero.jpg', caption: 'BidirImmune AI Engine switching between Forward Prediction and Reverse Optimization', kind: 'product' },
      { src: '/assets/projects/bipop/radial-146.jpg', caption: '146-cell-type radial immune perturbation signature output', kind: 'product' },
      { src: '/assets/projects/bipop/radar-5.jpg', caption: 'Cross-species 5-cell radar comparison and ranked prediction scores', kind: 'product' },
      { src: '/assets/projects/bipop/reverse-beam.jpg', caption: 'Reverse optimization beam search matching target profile against predicted drug response', kind: 'architecture' },
    ],
  },
];

export const UMER_COMMERCIAL_BUILDS: CommercialWebBuild[] = [
  {
    id: 'eurotech-ohio',
    title: 'Eurotech Auto Body',
    domainUrl: 'eurotechohio.com',
    liveUrl: 'https://eurotechohio.com',
    category: 'Next.js · PostgreSQL · Prisma',
    year: '2025–2026',
    summary:
      'Service-focused collision repair and auto body website for a 30+ year Columbus, OH specialist—covering collision repair, refinishing, frame and unibody alignment, dent/bumper repair, panel replacement, repair-process education, and instant estimate workflows.',
    highlights: [
      'Structured dual conversion CTAs ("Get a Free Estimate" & tap-to-call) above the fold.',
      'Built service catalog, King Ave shop location cards, FAQs, and contact pathways.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'REST APIs'],
    heroImage: '/assets/projects/eurotech/hero.png',
    midImage: '/assets/projects/eurotech/mid.png',
  },
  {
    id: 'premier-discount-tires',
    title: 'Premier Discount Tires',
    domainUrl: 'premierdiscounttires.com',
    liveUrl: 'https://premierdiscounttires.com',
    category: 'MERN Stack · Tailwind · Vercel',
    year: '2025–2026',
    summary:
      'Conversion-engineered automotive and tire services storefront presenting new and pre-owned tires, mounting & computerized balancing, brake repairs, suspension work, 4.7★ Google review social proof, FAQs, and rapid enquiry triggers.',
    highlights: [
      'Mobile-first roadside urgency layout with same-day appointment and click-to-call actions.',
      'Organized tire services, shop hours, customer reviews, and local SEO schema.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST APIs', 'SEO', 'Vercel'],
    heroImage: '/assets/projects/premier-tires/hero.png',
    midImage: '/assets/projects/premier-tires/mid.png',
  },
  {
    id: 'jollof-house',
    title: 'The Jollof House',
    domainUrl: 'jollofhousekitchen.com',
    liveUrl: 'https://jollofhousekitchen.com',
    category: 'WordPress · PHP · MySQL',
    year: '2025–2026',
    summary:
      'Hospitality and culinary web platform presenting Ghanaian and West African cuisine through menu highlights, signature dishes, daily deals, location & hours, and unified ordering pathways across Online Ordering, DoorDash, Grubhub, and Uber Eats.',
    highlights: [
      'Unified 4-channel hero ordering bar connecting direct pickup and major delivery apps.',
      'Custom Elementor + PHP + MySQL setup with Google Maps integration and local SEO.',
    ],
    stack: ['WordPress', 'PHP', 'MySQL', 'Elementor', 'JavaScript', 'CSS3', 'Google Maps', 'SEO'],
    heroImage: '/assets/projects/jollof-house/hero.png',
    midImage: '/assets/projects/jollof-house/mid.png',
  },
  {
    id: 'taco-and-grill',
    title: 'Taco & Grill',
    domainUrl: 'tacoandgrill.com',
    category: 'React · Firebase · Google Maps',
    year: '2025–2026',
    summary:
      'Responsive Mexican and Tex-Mex restaurant web application organizing menu discovery around popular dishes and meal categories, paired with live Firestore-backed menu data, opening hours, Google Maps location routing, and pickup/delivery enquiry pathways.',
    highlights: [
      'Category-driven menu exploration (Street Tacos, Fajita Platters, Burritos, Combos).',
      'Integrated Firebase Firestore, Google Maps API, responsive Bootstrap layout & local SEO.',
    ],
    stack: ['React.js', 'JavaScript', 'Bootstrap', 'Firebase', 'Firestore', 'Google Maps API', 'SEO'],
    interactiveMockup: 'taco-grill',
  },
  {
    id: 'pentabytex-web',
    title: 'PentaByteX Enterprise Web',
    domainUrl: 'pentabytex.com',
    liveUrl: 'https://pentabytex.com',
    category: 'Remote Web Developer · USA',
    year: '2025–2026',
    summary:
      'Built and optimized responsive commercial business websites and modern front-end/back-end features as a remote Web Developer for PentabyteX (Lincolnwood, USA), pairing clean UI engineering with 24-hour B2B proposal flows.',
    highlights: [
      'Contributed modern responsive web architectures, interactive UI sections & troubleshooting.',
      'Collaborated across international remote sprints delivering production business sites.',
    ],
    stack: ['React', 'TypeScript', 'WordPress', 'Tailwind CSS', 'Front-End & Back-End Web'],
    heroImage: '/assets/projects/pentabytex/hero.png',
    midImage: '/assets/projects/pentabytex/mid.png',
  },
];

export const UMER_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'pentabytex',
    role: 'Web Developer (Remote)',
    organization: 'PentabyteX',
    location: 'Lincolnwood, IL, USA · Remote',
    period: 'Dec 2025 – Dec 2026',
    badge: 'Commercial Web',
    summary:
      'Built, optimized, and maintained responsive commercial business websites across automotive, hospitality, and B2B verticals.',
    highlights: [
      'Engineered client storefronts including Eurotech Auto Body, Premier Discount Tires, The Jollof House, and Taco & Grill.',
      'Strengthened front-end and back-end implementation, responsive layouts, SEO structure, and production troubleshooting.',
    ],
  },
  {
    id: 'upwork',
    role: 'Top Rated Freelance Software & Web Engineer',
    organization: 'Upwork',
    location: 'Remote Global',
    period: 'Jan 2020 – Present',
    badge: 'Top Rated · 100% JSS',
    summary:
      'Achieved Upwork Top Rated status and maintained a 100% Job Success Score across 20+ shipped software projects since 2022.',
    highlights: [
      'Delivered 20+ production projects spanning Python, C++, JavaScript, React, Django, Flask, and cloud integrations.',
      'Recognized for clear technical communication, milestone reliability, and clean full-stack architecture.',
    ],
  },
  {
    id: 'saincube',
    role: 'AI & Web Development Intern',
    organization: 'SAINCUBE',
    location: 'Hyderabad, Sindh',
    period: 'May 2024 – Jun 2024',
    badge: 'Full-Stack & AI',
    summary:
      'Gained hands-on experience building, optimizing, and troubleshooting responsive web applications across front-end and back-end workflows.',
    highlights: [
      'Collaborated on user-friendly web projects using modern JavaScript, Python, and clean UI patterns.',
      'Applied practical front-end and back-end debugging across internship deliverables.',
    ],
  },
  {
    id: 'lumhs',
    role: 'IT Intern',
    organization: 'L.U.M.H.S. (Liaquat University of Medical & Health Sciences)',
    location: 'Jamshoro, Sindh',
    period: 'May 2023 – Jun 2023',
    badge: 'Web & Data Ops',
    summary:
      'Assisted with institutional website design, performance troubleshooting, and statistical data collection.',
    highlights: [
      'Debugged web portal bottlenecks to ensure smooth cross-device performance.',
      'Contributed to structured data collection and analytical reporting using statistical tools.',
    ],
  },
  {
    id: 'muet-chair',
    role: 'B.E. Computer Systems Engineering · Chair ACM MUET & MLSA Beta',
    organization: 'Mehran University of Engineering & Technology (MUET)',
    location: 'Jamshoro, Sindh',
    period: '2022 – 2026',
    badge: 'Chair ACM · MLSA Beta',
    summary:
      'Final Year Engineering Scholar combining computer vision, 3D AI systems, cloud engineering, and student chapter leadership.',
    highlights: [
      'CGPA 3.38 / 4.00 · FYP-II: Autonomous Traffic Sign Intelligence (99.5% mAP@0.50); Thesis: ArchiGen 3D.',
      'Served as Chair of the MUET ACM Student Chapter (2023–2024) and Microsoft Learn Student Ambassador — Beta (2024–Present).',
    ],
  },
];

export const UMER_SKILL_CLUSTERS: SkillCluster[] = [
  {
    code: '01',
    title: 'Full-Stack Web Engineering',
    description: 'High-conversion business storefronts, REST APIs, and modular web architectures.',
    tools: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5 / CSS3', 'Tailwind CSS', 'Bootstrap', 'Node.js / Express', 'Django', 'WordPress / PHP'],
  },
  {
    code: '02',
    title: 'AI, Computer Vision & 3D Systems',
    description: 'Real-time YOLO edge inference, biomedical XGBoost ensembles, and generative 3D CAD pipelines.',
    tools: ['Python', 'YOLO / PyTorch', 'OpenCV', 'ONNX Runtime', 'XGBoost', 'Scikit-learn', 'SciPy', 'SHAP', 'Gemini API', 'Three.js / Blender'],
  },
  {
    code: '03',
    title: 'Cloud, DevOps & Databases',
    description: 'Auto-scaling AWS workloads, multi-AZ databases, containerized CI/CD, and edge hardware.',
    tools: ['AWS Elastic Beanstalk', 'Amazon RDS & S3', 'CloudFront', 'CodePipeline', 'CloudWatch', 'Docker', 'PostgreSQL', 'MongoDB', 'MySQL / Firebase', 'Raspberry Pi 4'],
  },
  {
    code: '04',
    title: 'Mobile, Design & Craft',
    description: 'Cross-platform prototyping, version control, C++ foundations, and user-centered UI flows.',
    tools: ['Flutter / Dart', 'FlutterFlow', 'C++ / C#', 'Figma', 'Canva', 'Git & GitHub', 'Prisma ORM', 'Streamlit', 'Flask / FastAPI', 'Technical SEO'],
  },
];
