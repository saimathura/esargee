import { VISION } from '@/config'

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
  { id: 'founders', title: 'Founders', image: 'work.jpg', description: 'An AI researcher at IIT Hyderabad and a food and nutrition scientist with over a decade in teaching, research and industry consulting.' },
  { id: 'services', title: 'Services', image: 'services.jpg', description: 'We are preparing our first offerings. They will be announced here in the coming months.' },
]

export const founders = [
  {
    id: 'sai', name: 'Sai Mathura Krishnan K', role: 'Co-founder', image: 'sai-mathura.jpg',
    affiliation: 'Research Assistant, IIT Hyderabad',
    bio: [
      'Sai Mathura Krishnan K is a Research Assistant in the Department of Artificial Intelligence at IIT Hyderabad, working in the Machine Learning and Vision group under Dr. Vineeth N Balasubramanian. Sai Mathura Krishnan K earned an M.Sc. in Data Science and Computing from Sri Sathya Sai Institute of Higher Learning in 2024.',
      'Sai Mathura Krishnan K develops conformal prediction methods for concept bottleneck models to make AI more reliable and interpretable. In 2024, Sai Mathura Krishnan K delivered an in-depth session on Transformers to DRDO scientists.',
    ],
    badges: ['Uncertainty Estimation', 'Interpretable AI', 'Computer Vision', 'Object Detection', 'Reinforcement Learning'],
    links: [
      { label: 'Website', href: 'https://saimathura.github.io/' },
      { label: 'GitHub', href: 'https://github.com/saimathura' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sai-mathura-krishnan-7b035b1b3/' },
    ],
  },
  {
    id: 'lalitha', name: 'Dr. Lalitha A', role: 'Co-founder', image: 'lalitha.jpg',
    affiliation: 'Assistant Professor, SDNB Vaishnav College for Women',
    bio: [
      'Dr. Lalitha A is an Assistant Professor at SDNB Vaishnav College for Women, Chennai. Dr. Lalitha A earned a Ph.D. in Foods and Nutrition from Bharathiar University, comparing food folate in South and North Indian diets. Dr. Lalitha A has over 10 years of undergraduate and postgraduate teaching experience and has supervised 13 master’s dissertations.',
      'Dr. Lalitha A has consulted on total folate measurement using HPLC, collaborated with industry on AI for meat quality assessment and previously ran a cold-pressed oils venture. Dr. Lalitha A serves on the advisory editorial board of the IP Journal of Nutrition, Metabolism and Health Science, reviews for MDPI Sustainability, contributed to a Springer Nature book in 2026 and has collaborated with UNSW Australia and the University of Munich.',
    ],
    badges: ['Food Composition', 'Clinical Nutrition', 'Food Product Development', 'Food Analysis (HPLC)', 'Research Methods'],
    links: [],
  },
]

export const imagePath = (image: string) => `${import.meta.env.BASE_URL}images/${image}`
