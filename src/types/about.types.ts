export interface Career {
  title: string;
  period: string;
  active: boolean;
}

export interface TechStackGroup {
  label: string;
  items: string[];
}

export interface Award {
  id: string;
  title: string;
  event: string;
  date: string;
  contribution: string;
  summary: string;
  sections: { title: string; body: string; photo?: AwardPhoto }[];
  imagesHeading?: string;
  images?: AwardPhoto[];
  sources?: { href: string; label: string }[];
}

export interface AwardPhoto {
  src: string;
  caption: string;
}
