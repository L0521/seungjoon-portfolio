export interface Career {
  title: string;
  period: string;
  active: boolean;
}

export interface TechStackGroup {
  label: string;
  items: string[];
  /** 주력 스택이면 true (라벨을 강조색으로 표시) */
  primary: boolean;
}

export interface Award {
  title: string;
  event: string;
  date: string;
  details: string[];
}
