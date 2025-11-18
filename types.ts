import { LucideIcon } from 'lucide-react';

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}

export interface ProgramItem {
  id: number;
  title: string;
  subtitle: string;
  schedule: string;
  image: string;
  description: string;
}