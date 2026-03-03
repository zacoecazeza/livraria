export type Category = 'Livro' | 'TCC' | 'Monografia';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'seller' | 'buyer';
}

export interface AcademicItem {
  id: string;
  title: string;
  author: string;
  category: Category;
  price: number;
  description: string;
  coverImage: string;
  pages: number;
  year: number;
  sellerId?: string;
  documentName?: string;
  documentType?: string;
}

export interface ImageEditState {
  originalImage: string | null;
  editedImage: string | null;
  isProcessing: boolean;
  error: string | null;
}
