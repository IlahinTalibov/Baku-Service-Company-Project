  export interface ApiCategory {
    id: number;
    name: string;
    parent_id: number | null;
    children?: ApiSubCategory[];
  }
  export interface LanguageDataType {
    id: number;
    is_visible: boolean;
    code: string;
    name: string;
    image: string;
  }

  export interface ApiSubCategory {
    id: number;
    name: string;
    parent_id: number;
    children?: ApiItem[];
  }

  export interface ApiItem {
    id: number;
    name: string;
    parent_id: number;
  }