import { VISION } from '@/config'

export const SITE_INTRO = 'Research guidance for students and early-career researchers, with diet counselling and wellbeing support planned as our next step.'

export const navigation = [
  { id: 'vision', label: 'Vision' },
  { id: 'about', label: 'About' },
  { id: 'founders', label: 'Founders' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

export const showcase = [
  { id: 'vision', title: 'Vision', image: 'research.jpg', description: VISION.opening + VISION.emphasis + VISION.closing },
  { id: 'about', title: 'Story', image: 'food.jpg', description: 'EsArGee was founded by two researchers from different disciplines who share one standard: work that is evidence-based, transparent and built to last.' },
  { id: 'founders', title: 'Founders', image: 'work.jpg', description: 'An independent AI researcher and a food and nutrition researcher with experience in teaching and entrepreneurship.' },
  { id: 'services', title: 'Services', image: 'services.jpg', description: 'Our first priority is guidance on choosing research problems, developing a thesis and preparing work for journal publication. Diet counselling and wellbeing guidance are planned for a later phase.' },
]

export const founders = [
  {
    id: 'sai', name: 'Sai Mathura Krishnan K', role: 'Co-founder', image: 'sai-mathura.jpg',
    affiliation: 'Independent researcher',
    bio: [
      'Sai Mathura Krishnan K is an independent researcher focused on generative learning, particularly diffusion models, score-based methods and flow matching. Sai Mathura Krishnan K earned an M.Sc. in Data Science and Computing from Sri Sathya Sai Institute of Higher Learning and previously investigated conformal prediction and interpretable AI as a research assistant at IIT Hyderabad.',
      'Sai Mathura Krishnan K is interested in guiding students who want to explore generative modelling, its connections with reinforcement learning, or uncertainty quantification through conformal prediction. Other areas of interest include representation learning, parameter-efficient adaptation and multitask learning.',
    ],
    badges: ['Generative Learning', 'Diffusion Models', 'Flow Matching', 'Reinforcement Learning', 'Conformal Prediction'],
    links: [
      { label: 'Website', href: 'https://saimathura.github.io/' },
      { label: 'GitHub', href: 'https://github.com/saimathura' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sai-mathura-krishnan-7b035b1b3/' },
    ],
  },
  {
    id: 'lalitha', name: 'Dr. Lalitha A', role: 'Co-founder', image: 'lalitha.jpg',
    affiliation: 'Food and nutrition researcher',
    bio: [
      'Dr. Lalitha A has worked as an assistant professor at several colleges and has 10 years of research experience, 8 years of teaching experience and 2 years of experience as an entrepreneur. Dr. Lalitha A earned a Ph.D. in Foods and Nutrition from Bharathiar University and has supervised 13 master’s dissertations.',
      'At EsArGee, Dr. Lalitha A aims to guide early-career researchers in choosing research problems, developing a thesis and preparing manuscripts for journal publication. Dr. Lalitha A also plans to offer diet counselling focused on obesity and PCOS/PCOD, along with practical guidance on mind management and habits for a calmer daily life.',
      'Dr. Lalitha A has consulted on folate measurement using HPLC, collaborated with industry on AI for meat quality assessment and run a cold-pressed oils venture. Dr. Lalitha A has also contributed to a Springer Nature book and collaborated with UNSW Australia and the University of Munich.',
    ],
    badges: ['Food Composition', 'Clinical Nutrition', 'Food Product Development', 'Food Analysis (HPLC)', 'Research Methods'],
    links: [],
  },
]

export const imagePath = (image: string) => `${import.meta.env.BASE_URL}images/${image}`
