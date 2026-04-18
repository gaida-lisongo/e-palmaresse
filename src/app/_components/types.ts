// types.ts

export interface CategorieItem {
  _id: string;
  designation: string;
  total?: number;
}

export interface PageData {
  designation: string;
  onCreate: (payload: any) => void;
  onUpdate: (payload: any) => void;
  onDelete: (payload: any) => void;
  categories: {
    add: (payload: any) => void;
    delete: (_id: string) => void;
    onSelect?: (category: CategorieItem) => void;
    items: CategorieItem[];
  };
  data: any[];
}

export interface CardProps {
  data?: any;
  onSave?: (payload: any) => void;
  onUpdate?: (payload: any) => void;
  onDelete?: (payload: any) => void;
  onBack?: () => void;
}

export type ViewMode = "list" | "create" | "detail" | "add";
