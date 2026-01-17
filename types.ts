
import React from 'react';

export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  leadAttorneyId?: string;
}

export interface Attorney {
  id: string;
  name: string;
  title: string;
  focus: string;
  bio: string;
  imageUrl?: string;
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  email?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  caseType: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: Date;
}
