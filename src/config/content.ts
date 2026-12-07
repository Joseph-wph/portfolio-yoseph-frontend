import { ASSETS } from '@/config/assets';
import type {
  FaqItem,
  NavItem,
  Project,
  SocialLink,
  Stat,
  TechItem,
  Testimonial,
} from '@/types';

export const siteConfig = {
  name: 'Yoseph Rahardja',
  role: 'Frontend Web Developer',
  heroDescription:
    'I create modern, responsive and user-friendly websites and digital experiences that help brands grow and make a lasting impression',
  description:
    'Portfolio of Yoseph Rahardja, a frontend web developer building modern, responsive websites.',
  copyrightYear: new Date().getFullYear(),
} as const;

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
];
export const navCta: NavItem = { label: 'Contact Me', href: '#contact' };

export const stats: Stat[] = [
  { value: '1+', label: 'Years Experience' },
  { value: '5+', label: 'Project Delivered' },
  { value: '3+', label: 'Client Satisfaction' },
];

export const techSection = {
  title: 'Code, Design, and',
  highlight: 'Everything in Between',
  description:
    'These are the technologies that power my workflow and bring ideas to life.',
};

export const techStack: TechItem[] = [
  { name: 'Visual Studio Code', type: 'Code Editor', logo: ASSETS.tech.vscode },
  { name: 'React JS', type: 'Framework', logo: ASSETS.tech.react },
  { name: 'Next JS', type: 'Framework', logo: ASSETS.tech.nextjs },
  { name: 'Tailwind CSS', type: 'Framework', logo: ASSETS.tech.tailwind },
  { name: 'Javascript', type: 'Language', logo: ASSETS.tech.javascript },
  { name: 'Typescript', type: 'Language', logo: ASSETS.tech.typescript },
  { name: 'Figma', type: 'Design App', logo: ASSETS.tech.figma },
  { name: 'NodeJS', type: 'Javascript Runtime', logo: ASSETS.tech.nodejs },
  { name: 'ShadeCN UI', type: 'Design App', logo: ASSETS.tech.shadcn },
  { name: 'Radix UI', type: 'Design App', logo: ASSETS.tech.radix },
  { name: 'Framer Motion', type: 'Design App', logo: ASSETS.tech.framer },
  { name: 'Github', type: 'Repository', logo: ASSETS.tech.github },
];

export const workSection = {
  title: 'Design to',
  highlight: 'Code Accuracy',
  description:
    'We translated design mockups into pixel-perfect, responsive components, ensuring a smooth user experience across all devices.',
};

export const projects: Project[] = [
  {
    title: 'Sena Tama Konsultindo',
    category: 'Web Development',
    image: ASSETS.portfolio.senaTama,
    href: 'https://www.senatamakonsultindo.com/',
    badge: 'Best Portfolio',
  },
  {
    title: 'Primal Training',
    category: 'Web Development',
    image: ASSETS.portfolio.primalTraining,
    href: 'https://fitness-app-eight-brown.vercel.app/',
    badge: 'Best Portfolio',
  },
  {
    title: 'Movie Explorer',
    category: 'Web Development',
    image: ASSETS.portfolio.movieExplorer,
    href: 'https://movie-explorer-app-taupe.vercel.app/',
    badge: 'Best Portfolio',
  },
];

export const testimonialSection = {
  title: 'What They Say About',
  highlight: 'Working With Me',
  description:
    "Real words from clients, teammates, and mentors I've collaborated with on various projects.",
};

const sampleQuote =
  "Working with Yoseph was a smooth experience from start to finish. He translated our design into clean, responsive code and even suggested improvements we hadn't thought of. Highly recommended!";

export const testimonials: Testimonial[] = [1, 2, 3].map(() => ({
  quote: sampleQuote,
  name: 'Sarah Tan',
  role: 'Product Manager at Finovate',
  avatar: ASSETS.avatars.sarah,
  rating: 5,
}));

export const faqSection = {
  title: "Let's Clear",
  highlight: 'Things Up',
  description:
    "I've answered a few questions that usually come up when working with a frontend developer like me.",
};

export const faqs: FaqItem[] = [
  {
    question: 'What technologies do you work with?',
    answer:
      'I mainly work with HTML, CSS, JavaScript, and frameworks like React, Next.js, and Vue. I also have experience using Tailwind CSS, TypeScript, and working with APIs.',
  },
  {
    question: 'Do you work on freelance or remote projects?',
    answer:
      "Yes. I'm open to freelance and fully remote projects, and I'm comfortable collaborating across time zones.",
  },
  {
    question: 'Can you convert Figma or Sketch designs into code?',
    answer:
      'Absolutely. I turn Figma and Sketch designs into pixel-perfect, responsive components.',
  },
  {
    question: 'Do you collaborate with backend developers or teams?',
    answer:
      "Yes. I work closely with backend developers and designers, and I'm used to agreeing on API contracts early.",
  },
  {
    question: 'Are you available for full-time roles?',
    answer:
      "I'm open to full-time opportunities. Send me a message with the role details and we can talk.",
  },
];

export const contactSection = {
  title: "Let's",
  highlight: 'Work Together',
  description:
    "Have a project in mind or just want to say hi? Drop me a message — I'd love to hear from you.",
  submitLabel: "Let's Talk",
};

export const socialLinks: SocialLink[] = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/',
    icon: ASSETS.social.instagram,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/',
    icon: ASSETS.social.linkedin,
  },
];
