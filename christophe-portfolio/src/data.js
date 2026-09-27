// All portfolio content lives here. Facts are kept in sync with public/Christophe_Gakwaya_Resume_Portfolio.pdf

import nutriAthleteImg from './assets/projects/nutri-athlete.webp';
import askFinanceImg from './assets/projects/askfinanceai.webp';
import hingaHezaImg from './assets/projects/hinga-heza.webp';
import klcImg from './assets/projects/kigali-luxury-cocktails.webp';
import tokeoImg from './assets/projects/tokeo-academy.webp';
import trukImg from './assets/projects/truk.webp';

export const PROFILE = {
  name: "Christophe Gakwaya",
  location: "Kigali, Rwanda",
  email: "christophegakwaya@gmail.com",
  github: "https://github.com/Gakwaya011",
  linkedin: "https://www.linkedin.com/in/christophe-gakwaya-9204ba294/",
  cv: "/Christophe_Gakwaya_Resume_Portfolio.pdf",
  cvDownloadName: "Christophe_Gakwaya_CV.pdf",
};

export const SKILL_GROUPS = [
  { label: "Machine learning", items: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Hugging Face", "LangChain", "RAG", "Reinforcement Learning", "Pandas", "NumPy"] },
  { label: "Web", items: ["React", "Next.js", "TypeScript", "Node.js", "Express", "FastAPI", "Django", "Flask"] },
  { label: "Data & infra", items: ["PostgreSQL", "Prisma", "ChromaDB", "Docker", "Linux", "Nginx", "Git"] },
  { label: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "Dart", "C"] },
];

export const CLIENTS = [
  {
    name: "Kigali Luxury Cocktails",
    desc: "A mobile bar company that wanted a site as polished as their drinks. I built the site and an admin dashboard, so they update the menu, packages and gallery and reply to booking requests on their own.",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    url: "https://www.kigaliluxurycocktails.com",
    urlLabel: "kigaliluxurycocktails.com",
    image: klcImg,
  },
  {
    name: "Tokeo Academy",
    desc: "An online learning platform. I built the accounts and monthly subscriptions through Flutterwave, then set up their server myself with Nginx and SSL.",
    tags: ["React", "TypeScript", "Node.js", "Prisma"],
    url: "https://tokeoacademy.org",
    urlLabel: "tokeoacademy.org",
    image: tokeoImg,
  },
  {
    name: "TRUK Rwanda",
    desc: "A cold-chain company moving fresh produce from farms to market. Their platform shows where every truck and every load is, live.",
    tags: ["React", "Node.js", "TypeScript"],
    url: "https://truk.rw",
    urlLabel: "truk.rw",
    image: trukImg,
  },
];

export const BACKGROUND = [
  {
    title: "BSc Software Engineering",
    place: "African Leadership University",
    date: "Graduated July 2026",
    desc: "Machine learning track. GPA 4.25 / 5.",
  },
  {
    title: "Software Engineering Intern",
    place: "Gentech Solutions",
    date: "Sep – Dec 2024",
    desc: "Wrote backend services and REST APIs in Node and Express, and joined the team's testing and code reviews.",
  },
];

// Projects with an `image` get a screenshot. `featured` cards fill a 2x2 block on large screens,
// so each one should be followed by two regular projects that stack beside it.
export const PROJECTS = [
  {
    title: "nutri_athlete AI",
    hook: "Meal advice for athletes, based on food you can actually buy here.",
    desc: "Most nutrition apps are built around food you won't find in Kigali. I put together a dataset of 191 local foods, trained an XGBoost model on 15,000 workouts to estimate calories burned, and added a chat assistant (LLaMA 3.3 with RAG) that answers from real nutrition guidelines. About 30 athletes tried it out.",
    tags: ["RAG", "XGBoost", "FastAPI", "React"],
    links: [{ label: "GitHub", url: "https://github.com/Gakwaya011/athlete-recovery-AI" }],
    image: nutriAthleteImg,
    featured: true,
  },
  {
    title: "AskFinanceAI",
    hook: "A small language model that talks money.",
    desc: "I fine-tuned DistilGPT-2 on 2,000+ finance questions and answers with my own TensorFlow training loop. Training loss dropped by 53.5%, and the model is public on Hugging Face.",
    tags: ["TensorFlow", "Transformers", "W&B"],
    links: [
      { label: "GitHub", url: "https://github.com/Gakwaya011/AskFinanceAI" },
      { label: "Model", url: "https://huggingface.co/brillant024/finance-chatbot-model" },
    ],
    image: askFinanceImg,
  },
  {
    title: "Athlete Nutrition Optimizer",
    desc: "My first serious go at reinforcement learning. I trained PPO, A2C and DQN agents to plan meals, and the best one beat the baseline by 427 points.",
    tags: ["RL", "Python"],
    links: [{ label: "GitHub", url: "https://github.com/Gakwaya011/Christophe_Gakwaya_rl_summative" }],
  },
  {
    title: "Hinga Heza",
    hook: "Buying and selling farmland in Rwanda, without the guesswork.",
    desc: "Sellers list land along with its soil and crop history, and buyers browse and get in touch. Google sign-in, React on the front, Node and PostgreSQL behind it.",
    tags: ["React", "Node.js", "PostgreSQL"],
    links: [
      { label: "Live", url: "https://hinga-heza-app.onrender.com" },
      { label: "GitHub", url: "https://github.com/Gakwaya011/hinga-heza-app" },
    ],
    image: hingaHezaImg,
    featured: true,
  },
  {
    title: "Soil pH Prediction",
    desc: "Farmers enter a few readings on their phone and get a soil pH estimate back. A Random Forest model behind FastAPI, with a Flutter app on top.",
    tags: ["Scikit-learn", "FastAPI", "Flutter"],
    links: [
      { label: "GitHub", url: "https://github.com/Gakwaya011/Soil_PH_prediction" },
      { label: "Demo", url: "https://youtu.be/eCww5HfpBak" },
    ],
  },
  {
    title: "Vehicle Classifier",
    desc: "An image classifier with the unglamorous parts done properly: retraining through an API, Docker, a Streamlit UI and load tests with Locust.",
    tags: ["MLOps", "Flask", "Docker"],
    links: [
      { label: "Live", url: "https://vehicle-classifier-ui.onrender.com/" },
      { label: "GitHub", url: "https://github.com/Gakwaya011/Summative-assignment---MLOP" },
    ],
  },
  {
    title: "Bloom AgriTech",
    desc: "A team project for Rwandan farmers: a marketplace plus advice from experts. I wrote the Django backend, including market price tracking.",
    tags: ["Django", "React"],
    links: [{ label: "GitHub", url: "https://github.com/buwituze/Bloom-web-application" }],
  },
  {
    title: "Event_EASE",
    desc: "An event planning app with shared budgets and real-time collaboration, built with Flutter and Firebase.",
    tags: ["Flutter", "Firebase"],
    links: [{ label: "GitHub", url: "https://github.com/Gakwaya011/Event_EASE" }],
  },
];

// `file` is the downloadable PDF and `preview` the thumbnail, both served from public/certificates.
export const CERTIFICATES = [
  {
    name: "Machine Learning in Production",
    issuer: "DeepLearning.AI",
    date: "May 2026",
    file: "/certificates/deeplearningai-ml-in-production.pdf",
    preview: "/certificates/previews/deeplearningai-ml-in-production.webp",
    verify: "https://coursera.org/verify/JO0MUGN931OS",
  },
  {
    name: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    date: "Dec 2025",
    file: "/certificates/nvidia-fundamentals-of-deep-learning.pdf",
    preview: "/certificates/previews/nvidia-fundamentals-of-deep-learning.webp",
    verify: "https://learn.nvidia.com/certificates?id=iAiUwF_qQIGR4tMFiuIKCw",
  },
  {
    name: "Synapse AI Bootcamp",
    issuer: "Caltech",
    date: "Nov 2025",
    file: "/certificates/synapse-ai-caltech.pdf",
    preview: "/certificates/previews/synapse-ai-caltech.webp",
  },
  {
    name: "Applied Unsupervised Learning in Python",
    issuer: "University of Michigan",
    date: "Nov 2025",
    file: "/certificates/umich-applied-unsupervised-learning.pdf",
    preview: "/certificates/previews/umich-applied-unsupervised-learning.webp",
    verify: "https://coursera.org/verify/IT9JOOD0XXT4",
  },
  {
    name: "Supervised Machine Learning",
    issuer: "DeepLearning.AI & Stanford",
    date: "May 2025",
    file: "/certificates/deeplearningai-supervised-ml.pdf",
    preview: "/certificates/previews/deeplearningai-supervised-ml.webp",
    verify: "https://coursera.org/verify/V5BTDO97CTHT",
  },
  {
    name: "Agile Essentials",
    issuer: "Google",
    date: "Apr 2025",
    file: "/certificates/google-agile-essentials.pdf",
    preview: "/certificates/previews/google-agile-essentials.webp",
    verify: "https://coursera.org/verify/QIM0IUN6NCC3",
  },
  {
    name: "Flutter and Dart",
    issuer: "IBM",
    date: "Mar 2025",
    file: "/certificates/ibm-flutter-dart.pdf",
    preview: "/certificates/previews/ibm-flutter-dart.webp",
    verify: "https://coursera.org/verify/YD5FNELPI0S3",
  },
  {
    name: "Software Engineering (Back-end)",
    issuer: "ALX Africa",
    date: "Nov 2024",
    file: "/certificates/alx-software-engineering.pdf",
    preview: "/certificates/previews/alx-software-engineering.webp",
    verify: "https://intranet.alxswe.com/certificates/2ZpBXNfYcE",
  },
];
