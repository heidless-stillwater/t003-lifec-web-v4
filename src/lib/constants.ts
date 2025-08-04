import { Briefcase, DollarSign, Users, Award, BarChart, Zap, type LucideIcon } from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
};

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
];

export type Service = {
  title: string;
  description: string;
  price: string;
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    title: 'Career Coaching',
    description: 'Navigate your career path with confidence. We help with transitions, promotions, and skill development.',
    price: '$150 / session',
    icon: Briefcase,
  },
  {
    title: 'Executive Coaching',
    description: 'Enhance your leadership skills and drive organizational success. For managers, directors, and C-level executives.',
    price: '$300 / session',
    icon: Award,
  },
  {
    title: 'Life Coaching',
    description: 'Find balance, purpose, and fulfillment in all areas of your life. Set and achieve personal goals.',
    price: '$120 / session',
    icon: Users,
  },
  {
    title: 'Performance Coaching',
    description: 'Maximize your potential and achieve peak performance in your professional or personal endeavors.',
    price: '$180 / session',
    icon: BarChart,
  },
  {
    title: 'Financial Coaching',
    description: 'Gain control over your finances, from budgeting and saving to investing and retirement planning.',
    price: '$200 / session',
    icon: DollarSign,
  },
  {
    title: 'Startup Coaching',
    description: 'Turn your vision into a reality. We guide entrepreneurs through the challenges of starting and scaling a business.',
    price: '$250 / session',
    icon: Zap,
  },
];

export type Testimonial = {
  name: string;
  title: string;
  quote: string;
  avatarUrl: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah J.',
    title: 'Marketing Director',
    quote: 'Fly Coaching transformed my approach to leadership. I\'m more confident and effective in my role than ever before.',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
  {
    name: 'Michael B.',
    title: 'Startup Founder',
    quote: 'The guidance I received was invaluable for navigating the early stages of my company. Highly recommended for any entrepreneur.',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
  {
    name: 'Emily R.',
    title: 'Graphic Designer',
    quote: 'I was feeling stuck in my career. My coach helped me identify my strengths and find a path that truly excites me.',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
  {
    name: 'David L.',
    title: 'CFO',
    quote: 'The financial coaching sessions provided clarity and a solid plan for my family\'s future. An incredible return on investment.',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
];
