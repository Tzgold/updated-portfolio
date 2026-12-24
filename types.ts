export interface CreativityItem {
  title: string;
  description: string;
  icon: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  image?: string;
  shots?: string[];
  logo?: string;
  linkLive?: string;
  linkSource?: string;
  sourceLabel?: string;
  technologies?: string[];
  fit?: 'cover' | 'contain';
}

export interface TimelineItem {
  date: string;
  title: string;
  subtitle?: string;
  description: string;
  bullets?: string[];
  logo?: string;
}
