export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  tech: string[];
  features: string[];
  metrics: { label: string; value: string }[];
  github: string;
  live: string;
  color: string;
  gradient: string;
  category: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
  tech: string[];
  color: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface CommandItem {
  label: string;
  value: string;
  icon: string;
  external?: boolean;
}

export interface CommandGroup {
  group: string;
  items: CommandItem[];
}
