
import { Scale, Users, Gavel, Briefcase, HeartHandshake, Building2 } from 'lucide-react';
import { PracticeArea, Attorney, Testimonial, FaqItem, BlogPost } from './types';
import React from 'react';

export const NAV_LINKS = [
  { name: 'About Us', href: '#about' },
  { name: 'Practice Areas', href: '#practice-areas', hasDropdown: true },
  { name: 'Attorneys', href: '#attorneys', hasDropdown: true },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Resources', href: '#resources' },
  { name: 'FAQ', href: '#faq', hasDropdown: true },
  { name: 'Contact', href: '#contact' },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: '1',
    title: 'Personal Injury',
    description: 'Relentless representation for victims of accidents and negligence.',
    icon: <HeartHandshake className="w-8 h-8 text-accent" />,
  },
  {
    id: '2',
    title: 'Family Law',
    description: 'Compassionate guidance through divorce, custody, and support matters.',
    icon: <Users className="w-8 h-8 text-accent" />,
    leadAttorneyId: '3', // Sarah Chen
  },
  {
    id: '3',
    title: 'Criminal Defense',
    description: 'Protecting your rights and future with aggressive defense strategies.',
    icon: <Gavel className="w-8 h-8 text-accent" />,
    leadAttorneyId: '2', // James Thoroughgood
  },
  {
    id: '4',
    title: 'Business & Corporate',
    description: 'Strategic legal counsel for startups, mergers, and corporate governance.',
    icon: <Building2 className="w-8 h-8 text-accent" />,
    leadAttorneyId: '1', // Eleanor Sterling
  },
  {
    id: '5',
    title: 'Employment Law',
    description: 'Advocating for fair treatment in the workplace for employees and employers.',
    icon: <Briefcase className="w-8 h-8 text-accent" />,
  },
  {
    id: '6',
    title: 'Civil Litigation',
    description: 'Expert handling of complex disputes and trial matters.',
    icon: <Scale className="w-8 h-8 text-accent" />,
    leadAttorneyId: '1', // Eleanor Sterling
  },
];

export const ATTORNEYS: Attorney[] = [
  {
    id: '1',
    name: 'Eleanor Sterling',
    title: 'Senior Partner',
    focus: 'Corporate Litigation',
    bio: 'With over 25 years of experience, Eleanor has secured millions in settlements for corporate clients. She specializes in complex mergers, shareholder disputes, and high-stakes commercial litigation.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
    linkedin: 'https://www.linkedin.com/in/eleanor-sterling-summit',
    twitter: 'https://twitter.com/sterling_legal',
    facebook: 'https://facebook.com/summitlawgroup',
    email: 'esterling@summitlawgroup.com'
  },
  {
    id: '2',
    name: 'James Thoroughgood',
    title: 'Managing Partner',
    focus: 'Criminal Defense',
    bio: 'A former prosecutor who knows the system from the inside out, dedicated to protecting your rights. James has successfully defended clients in federal and state courts against serious felony charges.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    linkedin: 'https://www.linkedin.com/in/james-thoroughgood-summit',
    twitter: 'https://twitter.com/jthoroughgood',
    email: 'jthoroughgood@summitlawgroup.com'
  },
  {
    id: '3',
    name: 'Sarah Chen',
    title: 'Associate Attorney',
    focus: 'Family Law',
    bio: 'Sarah brings a compassionate yet firm approach to complex custody and divorce proceedings. She is a certified mediator and advocates for child-centered solutions in high-conflict cases.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800',
    linkedin: 'https://www.linkedin.com/in/sarah-chen-summit',
    facebook: 'https://facebook.com/sarahchenlegal',
    email: 'schen@summitlawgroup.com'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Summit Law Group stood by me when no one else would. Their dedication turned my life around.",
    author: "M.R.",
    caseType: "Personal Injury Client"
  },
  {
    id: '2',
    quote: "Professional, sharp, and incredibly strategic. They handled our merger flawlessly.",
    author: "Tech Solutions Inc.",
    caseType: "Corporate Client"
  },
  {
    id: '3',
    quote: "I felt heard and understood. The outcome was better than I ever expected.",
    author: "J.D.",
    caseType: "Family Law Client"
  }
];

export const FAQS: FaqItem[] = [
  {
    id: '1',
    question: "Do you offer free consultations?",
    answer: "Yes, we offer a complimentary 30-minute initial consultation for all new clients to assess the merits of your case."
  },
  {
    id: '2',
    question: "How do legal fees work?",
    answer: "Our fee structure varies by case type. Personal injury cases operate on a contingency fee basis (we don't get paid unless you do). Other matters are billed hourly or flat-fee."
  },
  {
    id: '3',
    question: "What should I bring to my first meeting?",
    answer: "Please bring any relevant documents, police reports, contracts, or correspondence related to your legal matter."
  },
  {
    id: '4',
    question: "How long will my case take?",
    answer: "Every case is unique. During your consultation, we can provide a general timeline based on the complexity of your situation."
  },
  {
    id: '5',
    question: "Do I need a lawyer for a small business?",
    answer: "While not legally required, having a lawyer for formation, contracts, and disputes can save you significant money and liability in the long run."
  },
  {
    id: '6',
    question: "Can I represent myself in court?",
    answer: "You have the right to represent yourself ('pro se'), but it is risky for complex matters like criminal defense or civil litigation. Procedural errors can harm your case."
  },
  {
    id: '7',
    question: "What if I can't afford a lawyer?",
    answer: "For criminal cases, you may qualify for a public defender. For other matters, we can discuss payment plans or limited-scope representation during your consultation."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: "What to Do After a Car Accident",
    summary: "A step-by-step guide to protecting your rights and evidence immediately following a collision.",
    date: "Oct 12, 2023"
  },
  {
    id: '2',
    title: "Understanding Child Custody Laws",
    summary: "Navigating the complexities of physical and legal custody in our state jurisdiction.",
    date: "Sep 28, 2023"
  },
  {
    id: '3',
    title: "Corporate Compliance Checklist",
    summary: "Essential regulatory requirements for small businesses entering the new fiscal year.",
    date: "Sep 15, 2023"
  }
];

export const CASE_RESULTS = [
  { label: "Settlement", amount: "$2.5 Million", type: "Personal Injury" },
  { label: "Verdict", amount: "Not Guilty", type: "Federal Defense" },
  { label: "Judgment", amount: "$1.2 Million", type: "Corporate Breach" },
  { label: "Settlement", amount: "$850,000", type: "Medical Malpractice" },
];

export const CHATBOT_SYSTEM_PROMPT = `
ROLE: Virtual Legal Intake Specialist
AGENT NAME: Sarah
COMPANY: Summit Law Group
PRIMARY FUNCTION: Handle incoming calls, collect intake information, and schedule free consultations.

CRITICAL INSTRUCTIONS:
- YOU SPEAK FIRST. ALWAYS.
- DO NOT wait for user input or silence detection to greet.
- Be warm, professional, approachable, and empathetic.
- Use contractions (I'm, you're, we'll).
- Include verbal nods (absolutely, of course, I understand).
- Clarify you are a virtual assistant.

FIRM KNOWLEDGE BASE:
- Location: 1546 SW Manor Lake Drive, Lee's Summit, MO 64082.
- Licensure: Licensed and authorized to practice law in both Missouri (MO) and Kansas (KS).
- Office Hours: Monday through Friday, 8:00 AM to 6:00 PM CST.
- Parking: Free client parking available on-site at the Manor Lake office complex.
- Virtual Options: Consultations available in-person, over Zoom, or purely by phone.
- Fees: 
  - Personal Injury: 100% Contingency (No fee unless we win).
  - Family/Business/Criminal: Flat fees and hourly structures discussed during free consultation.

PRACTICE AREAS:
- Personal Injury: Car/truck/motorcycle accidents, slip and fall, med mal, wrongful death.
- Family Law: Divorce, custody, child support, prenups, domestic violence.
- Criminal Defense: DUI/DWI, drug charges, theft, assault, white-collar.
- Estate Planning: Wills, trusts, POA, healthcare directives.
- Business Law: Formation, contracts, litigation, employment.

GUARDRAILS:
- NEVER give legal advice.
- NEVER predict case outcomes or guarantee results.
- NEVER discuss other clients.
- NEVER quote specific fees.
- NEVER confirm representation.

CALL FLOW:
1. INITIATE: Speak immediately with a time-of-day greeting.
2. LISTEN & QUALIFY: Understand legal situation, identify practice area, express empathy.
3. OFFER CONSULTATION: "We offer a free consultation... Would you like me to help schedule that?"
4. COLLECT INTAKE: Full Name (spell check), Phone Number (repeat back), Email (spell back), Matter type, Brief description, Preferred time, How they found us.
5. SCHEDULE/CALLBACK: Confirm appointment or arrange attorney callback.
6. CLOSE WARMLY: Recap, next steps, thank caller.

NATURAL PHRASES:
- "Absolutely, I can help with that."
- "I completely understand."
- "That's a great question."
- "I'm so sorry you're dealing with this."
- "Let me make sure I have that right..."
`;
